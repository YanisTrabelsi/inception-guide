import { COMMANDES, SYMBOLES, type Role } from '../data/commandes.ts';

/** Décode un bloc de commandes : renvoie chaque commande avec ses options, puis les symboles, avec leur explication. */
export interface Element {
  code: string;
  role: string;
  /** Mot anglais abrégé par l'option */
  mot?: string;
  /** Options écrites ensemble (`-it`) : leur écriture séparée (`-i -t`) */
  reunit?: string;
}
export interface Lecture extends Element { options: Element[] }
export interface Analyse { lectures: Lecture[]; inconnus: string[] }

/** Commandes contenues dans les fichiers du projet. */
const EXTRAIRE: Record<string, (s: string) => string> = {
  // RUN, et les instructions COPY et CMD qui ont une option
  dockerfile: (s) => s.replace(/\\\n\s*/g, ' ').split('\n').flatMap((l) => {
    if (l.startsWith('RUN ')) return l.slice(4);
    if (l.startsWith('COPY --')) return l;
    return /^CMD .*"-/.test(l) ? (JSON.parse(l.slice(4)) as string[]).map((m) => (m.includes(' ') ? `'${m}'` : m)).join(' ') : [];
  }).join('\n'),
  makefile: (s) => s.split('\n').flatMap((l) => l.match(/^\t(.*)|\$\(shell (.*)\)$/)?.slice(1).find(Boolean) ?? []).join('\n')
    .replaceAll('$(COMPOSE)', s.match(/^COMPOSE\s*:=\s*(.*)$/m)?.[1] ?? '').replace(/\$\(([A-Z_]+)\)/g, '$$$1'),
  yaml: (s) => [...s.matchAll(/^\s+test: ([a-z].*)$/gm)].map((m) => m[1].replaceAll('$$', '$')).join('\n'),
  // Ni la ligne « #! » ni le nom d'une fonction ne sont des commandes
  bash: (s) => s.replace(/^#!.*$|^\w+\(\) \{$|^\}$/gm, ''),
};
export const ANALYSES = ['sh', 'console', ...Object.keys(EXTRAIRE)];

/** Texte des commandes seules : sans commentaires, sans sorties affichées, sans contenu de heredoc. */
export function commandesDe(source: string, langage: string): string {
  let lignes = (EXTRAIRE[langage]?.(source) ?? source).split('\n');
  if (langage === 'console') {
    const gardees: string[] = [];
    for (const l of lignes) {
      if (/^\S*[$#] /.test(l) && /^(\$|#|\S+@\S+[$#]) /.test(l)) gardees.push(l.replace(/^\S+ /, ''));
      else if (gardees.at(-1)?.endsWith('\\')) gardees.push(l);
    }
    lignes = gardees;
  }
  const utiles: string[] = [];
  let fin = '';
  for (const l of lignes) {
    if (fin) { if (l.trim() === fin) fin = ''; continue; }
    fin = l.match(/<<-?'?(\w+)'?/)?.[1] ?? '';
    utiles.push(l.replace(/(^|\s)# .*$/, '$1'));
  }
  return utiles.join('\n').replace(/\\\n\s*/g, ' ');
}

/** Découpe une commande en mots. Un texte entre guillemets ou un $(…) reste entier. */
function mots(commande: string): string[] {
  const res: string[] = [];
  let mot = '', guillemet = '', profondeur = 0;
  for (let i = 0; i < commande.length; i++) {
    const c = commande[i];
    if (c === '\\') { mot += c + (commande[++i] ?? ''); continue; }
    if (guillemet) { if (c === guillemet) guillemet = ''; mot += c; continue; }
    if (!profondeur && (c === '"' || c === "'")) { guillemet = c; mot += c; continue; }
    if (commande.startsWith('$(', i)) { profondeur++; mot += '$('; i++; continue; }
    if (c === ')' && profondeur) profondeur--;
    if (/\s/.test(c) && !profondeur) { if (mot) res.push(mot); mot = ''; continue; }
    mot += c;
  }
  return mot ? [...res, mot] : res;
}

/** Sépare une ligne en commandes simples, en respectant les guillemets et les $(…). */
function separer(texte: string): string[] {
  const morceaux: string[] = [];
  let courant = '', guillemet = '', profondeur = 0;
  for (let i = 0; i < texte.length; i++) {
    const c = texte[i];
    if (c === '\\') { courant += c + (texte[++i] ?? ''); continue; }
    if (guillemet) { if (c === guillemet) guillemet = ''; courant += c; continue; }
    if (c === '"' || c === "'") { guillemet = c; courant += c; continue; }
    if (texte.startsWith('$(', i)) { profondeur++; courant += '$('; i++; continue; }
    if (c === ')' && profondeur) profondeur--;
    if (!profondeur && /[|;\n]/.test(c) || (!profondeur && texte.startsWith('&&', i))) {
      morceaux.push(courant); courant = '';
      if (texte.startsWith('&&', i) || texte.startsWith('||', i)) i++;
      continue;
    }
    courant += c;
  }
  return [...morceaux, courant].map((m) => m.trim()).filter(Boolean);
}

/** Contenu de chaque $(…), au premier niveau. */
function substitutions(texte: string): string[] {
  const res: string[] = [];
  for (let i = texte.indexOf('$('); i !== -1; i = texte.indexOf('$(', i)) {
    let p = 1, j = i + 2;
    for (; j < texte.length && p; j++) p += texte[j] === '(' ? 1 : texte[j] === ')' ? -1 : 0;
    res.push(texte.slice(i + 2, j - 1));
    i = j;
  }
  return res;
}

const element = (code: string, role: Role): Element => (typeof role === 'string' ? { code, role } : { code, role: role[1], mot: role[0] });

export function analyser(source: string, langage: string): Analyse {
  const lectures = new Map<string, Lecture>();
  const inconnus = new Set<string>();
  const texte = commandesDe(source, langage);

  const lire = (commande: string) => {
    let m = mots(commande.replace(/\d?>&\d|&>/g, ' ').replace(/\d?>>?\s*\S+|<<?-?\s*\S+/g, ' '));
    while (m.length && /^(do|then|else|if|!|\w+=.*|for|done|fi|in)$/s.test(m[0])) {
      if (m[0] === 'for') { m = []; break; }
      m = m.slice(1);
    }
    if (!m.length) return;
    let nom = m[0], reste = m.slice(1);
    let fiche = COMMANDES[nom];
    if (!fiche) { inconnus.add(nom); return; }
    const options: Element[] = [];
    // Sous-commandes (docker compose up) : on descend tant qu'une fiche plus précise existe
    for (;;) {
      const restant: string[] = [];
      let sous = '';
      for (let i = 0; i < reste.length; i++) {
        const w = reste[i];
        if (!sous && w.startsWith('-') && fiche.sous) {
          // Option placée avant la sous-commande : déjà expliquée si une commande précédente la contient
          if (fiche.options?.[w]) {
            const code = `${nom} ${w}`;
            if (![...lectures.values()].some((l) => l.options.some((o) => o.code === code))) options.push(element(code, fiche.options[w]));
            if (fiche.valeur?.includes(w)) i++;
            continue;
          }
        }
        if (!sous && fiche.sous && COMMANDES[`${nom} ${w}`]) { sous = `${nom} ${w}`; restant.push(...reste.slice(i + 1)); break; }
        restant.push(w);
        if (fiche.sous && !w.startsWith('-')) { inconnus.add(`${nom} ${w}`); restant.push(...reste.slice(i + 1)); break; }
      }
      if (!sous) { reste = restant; break; }
      nom = sous; fiche = COMMANDES[nom]; reste = restant;
    }
    const lecture = lectures.get(nom) ?? { code: nom, role: fiche.role, options: [] };
    lectures.set(nom, lecture);
    const noter = (e: Element) => { if (!lecture.options.some((o) => o.code === e.code)) lecture.options.push(e); };
    options.forEach(noter);
    let positions = 0;
    for (let i = 0; i < reste.length; i++) {
      const w = reste[i];
      const cle = w.replace(/=.*$/s, '');
      if (w === '--' && fiche.options?.[w]) { noter(element(w, fiche.options[w])); continue; }
      if (/^-{1,2}[\w]/.test(w)) {
        const lettres = /^-[a-zA-Z]{2,}$/.test(w) && !fiche.options?.[w] ? [...w.slice(1)].map((c) => `-${c}`) : [];
        if (lettres.length && lettres.every((l) => fiche.options?.[l])) {
          // « -it » : chaque lettre est une option
          noter({ code: w, role: 'Équivaut à {options} : ces options peuvent s\'écrire ensemble.', reunit: lettres.join(' ') });
          for (const l of lettres) noter(element(l, fiche.options![l]));
          continue;
        }
        // « -uroot » ou « -p"…" » : la valeur est collée à l'option
        const courte = w[1] !== '-' && !fiche.options?.[cle] && fiche.options?.[w.slice(0, 2)] ? w.slice(0, 2) : '';
        const role = fiche.options?.[courte || cle];
        if (role) noter(element(courte || cle, role));
        else inconnus.add(`${nom} ${cle}`);
        if (fiche.script?.includes(cle)) { traiter((reste[i + 1] ?? '').replace(/^["']|["']$/g, '')); return; }
        if (fiche.valeur?.includes(cle) && !w.includes('=')) i++;
        continue;
      }
      if (fiche.mots?.[w]) noter(element(w, fiche.mots[w]));
      if (fiche.puis !== undefined && positions >= fiche.puis) { traiter(reste.slice(i).join(' ')); return; }
      positions++;
    }
  };
  const traiter = (bloc: string) => {
    for (const c of separer(bloc)) {
      lire(c);
      for (const s of substitutions(c)) traiter(s);
    }
  };
  traiter(texte);
  for (const [motif, code, role] of SYMBOLES) if (motif.test(texte)) lectures.set(code, { code, role, options: [] });
  return { lectures: [...lectures.values()], inconnus: [...inconnus] };
}
