import { GLOSSAIRE, type Terme } from '../data/glossaire.ts';

/** Un terme dans la langue de la page ; « cle » est le terme français, qui sert d'identifiant. */
export interface Entree extends Terme { cle: string }
export type Glossaire = Entree[];
export const FRANCAIS: Glossaire = GLOSSAIRE.map((t) => ({ ...t, cle: t.terme }));

/**
 * Repère les mots du glossaire dans du HTML déjà rendu.
 * - `annoter` rend cliquable la première apparition de chaque terme d'une page ;
 * - `occurrences` sert au contrôle « aucun mot avant son explication » (scripts/verifier-termes.mjs).
 */
const jamais = 'script|style|svg|pre|a|code';
const schemas = 'infra-schema|pid-un|cycle-conteneur|survie-donnees';
const decoupe = (balises: string) =>
  new RegExp(`<!--[\\s\\S]*?-->|<(${balises})\\b[\\s\\S]*?</\\1>|<(?:"[^"]*"|'[^']*'|[^'">])*>`, 'g');
const ANNOTER = `${jamais}|button|summary|label|h[1-6]|dl|figure|${schemas}`;
const REPLIE = decoupe(ANNOTER);
const VISIBLE = decoupe(`${ANNOTER}|section`);
const POUR_CONTROLER = decoupe(jamais);

const formesDe = (t: Terme) => t.formes ?? [t.terme];
const LETTRES = '\\p{L}\\p{N}';
const motifs = new Map<Glossaire, RegExp>();
const motif = (g: Glossaire, colle = false) => motifs.get(g) ?? (motifs.set(g, motifDe(g, colle)), motifs.get(g)!);
function motifDe(glossaire: Glossaire, colle: boolean) {
  // En chinois et en coréen, un mot touche ses voisins : seules les lettres latines servent de limite
  const lettres = colle ? 'A-Za-z0-9' : LETTRES;
  const formes = glossaire.flatMap((t, i) => formesDe(t).map((f) => ({ f, i })));
  formes.sort((a, b) => b.f.length - a.f.length);
  const groupes = formes.map(({ f, i }) => `(?<t${i}_${formes.findIndex((x) => x.f === f)}>${f.replaceAll("'", "(?:'|’|&#39;)").replaceAll(' ', '[ \\u00a0\\n]')})`);
  return new RegExp(`(?<![${lettres}_/.&-])(?:${groupes.join('|')})(?![${lettres}_/]|-[${lettres}])`, 'giu');
}
const termeDe = (glossaire: Glossaire, m: RegExpMatchArray) => {
  const cle = Object.entries(m.groups!).find(([, v]) => v !== undefined)![0];
  return glossaire[Number(cle.slice(1).split('_')[0])];
};

function* textes(html: string, separateur: RegExp) {
  let debut = 0;
  for (const m of html.matchAll(separateur)) {
    if (m.index > debut) yield { debut, fin: m.index };
    debut = m.index + m[0].length;
  }
  if (debut < html.length) yield { debut, fin: html.length };
}

export function occurrences(html: string): { terme: Terme; mot: string; position: number }[] {
  const trouves = [];
  for (const { debut, fin } of textes(html, POUR_CONTROLER))
    for (const m of html.slice(debut, fin).matchAll(motif(FRANCAIS))) trouves.push({ terme: termeDe(FRANCAIS, m), mot: m[0], position: debut + m.index });
  return trouves;
}

export const ancreDe = (terme: string) =>
  terme.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** `connu` dit si le terme est expliqué dans un chapitre précédent : lui seul mérite un rappel. */
export function annoter(html: string, glossaire: Glossaire, colle: boolean, connu: (t: Terme) => boolean): { html: string; termes: Entree[] } {
  const termes: Entree[] = [];
  // Le texte visible d'abord, puis les « Pour approfondir » repliés (<section>), pour les termes restants
  for (const separateur of [VISIBLE, REPLIE]) html = passe(html, separateur, glossaire, motif(glossaire, colle), connu, termes);
  return { html, termes };
}

function passe(html: string, separateur: RegExp, glossaire: Glossaire, cherche: RegExp, connu: (t: Terme) => boolean, termes: Entree[]): string {
  let sortie = '';
  let curseur = 0;
  for (const { debut, fin } of textes(html, separateur)) {
    sortie += html.slice(curseur, debut);
    sortie += html.slice(debut, fin).replace(cherche, (...args) => {
      const groups = args.at(-1);
      const terme = termeDe(glossaire, { groups } as unknown as RegExpMatchArray);
      if (termes.includes(terme) || !connu(terme)) return args[0];
      termes.push(terme);
      return `<button type="button" class="terme" popovertarget="def-${ancreDe(terme.cle)}">${args[0]}</button>`;
    });
    curseur = fin;
  }
  return sortie + html.slice(curseur);
}
