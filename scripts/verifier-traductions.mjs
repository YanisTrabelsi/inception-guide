// Compare chaque traduction à sa source française : structure, code, liens, dictionnaire, et date de la source.
//   verifier-traductions.mjs [langue] [chapitre]             contrôle
//   verifier-traductions.mjs --marquer langue [chapitre]     enregistre la version française qui vient d'être traduite
//   verifier-traductions.mjs --modele                        met à jour src/i18n/modele.json (après I18N_EXTRAIRE=1 npm run build)
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { GLOSSAIRE } from '../src/data/glossaire.ts';

const R = new URL('../', import.meta.url).pathname;
const lire = (f) => readFileSync(R + f, 'utf8');
const args = process.argv.slice(2), marquer = args.includes('--marquer');
const [langue, chapitre] = args.filter((a) => !a.startsWith('--'));
const ETAT = 'src/i18n/sources.json';
const etat = existsSync(R + ETAT) ? JSON.parse(lire(ETAT)) : {};
const empreinte = (s) => createHash('sha256').update(s).digest('hex').slice(0, 12);
const CHAP = readdirSync(R + 'src/content/chapitres').map((f) => f.replace('.mdx', '')).filter((c) => !chapitre || c === chapitre);
const LANGUES = readdirSync(R + 'src/i18n').filter((f) => /^[a-z]{2}\.json$/.test(f)).map((f) => f.slice(0, 2)).filter((l) => !langue || l === langue);

const corps = (s) => s.replace(/^---[\s\S]*?\n---\n/, '');
const sansCode = (s) => corps(s).replace(/^```[\s\S]*?^```/gm, '');
const compter = (liste) => [...liste].sort();
const BLOCS = (s) => [...corps(s).matchAll(/^```(\w*)[^\n]*\n([\s\S]*?)^```/gm)];
/** Noms d'exemple : en français dans la source, en anglais dans toutes les traductions. */
const EXEMPLES = [['essai-final', 'final-test'], ['essai', 'test'], ['mon-site', 'my-site'], ['rate', 'failed'], ['court', 'short'], ['bonjour.sh', 'hello.sh'], ['Bonjour', 'Hello'],
  ['MOT_DE_PASSE', 'PASSWORD'], ['PRENOM', 'NAME'], ['/donnees', '/data'], ['<ton-depot>', '<your-repo>'], ['/tmp/vu.txt', '/tmp/seen.txt'], ['/nexiste', '/missing']];
const enAnglais = (l) => EXEMPLES.reduce((x, [fr, en]) => x.replace(new RegExp(`(?<![\\w-])${fr}(?![\\w-])`, 'g'), en), l);
/** Une commande sans ses phrases d'exemple ni ses commentaires : le reste doit être identique. */
const commande = (l) => l.replace(/(^|\s)# .*$/, '').replace(/"[^"]*"|'[^']*'/g, '""').replace(/\s+/g, ' ').trim();
const REGLES = {
  'niveaux des titres': (s) => [...sansCode(s).matchAll(/^(#{2,6}) /gm)].map((m) => m[1]),
  'composants': (s) => [...sansCode(s).matchAll(/<\/?([A-Z]\w+)/g)].map((m) => m[0]),
  'pages du sujet': (s) => [...sansCode(s).matchAll(/ page="([^"]+)"/g)].map((m) => m[1]),
  'captures et fichiers': (s) => [...sansCode(s).matchAll(/ (?:nom|chemin)="([^"]+)"/g)].map((m) => m[1]),
  'lignes annotées': (s) => [...sansCode(s).matchAll(/^\s*\['([\d-]+)',/gm)].map((m) => m[1]),
  'échanges': (s) => [...sansCode(s).matchAll(/\{ de: (\d)(?:, vers: (\d))?/g)].map((m) => m[0]),
  'lignes de tableau': (s) => [...sansCode(s).matchAll(/^\|/gm)].length,
  'liens internes': (s) => compter([...sansCode(s).matchAll(/\]\((\/[^)]*|#[^)]*)\)/g)].map((m) => m[1])),
  'liens externes': (s) => [...sansCode(s).matchAll(/\]\(https?:/g)].length,
  'langage des blocs': (s) => BLOCS(s).map((m) => m[1]),
  'commandes': (s) => BLOCS(s).filter((m) => ['sh', 'console'].includes(m[1])).flatMap((m) => m[2].split('\n').filter((l) => m[1] === 'sh' || l.startsWith('$ ')).map(enAnglais).map(commande).filter(Boolean)),
  'lignes des blocs': (s) => BLOCS(s).map((m) => m[2].split('\n').length),
};
const difference = (a, b) => {
  if (!Array.isArray(a)) return a === b ? '' : `${b} au lieu de ${a}`;
  for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) return `n° ${i + 1} : « ${b[i] ?? 'absent'} » au lieu de « ${a[i] ?? 'rien'} »`;
  return '';
};

if (args.includes('--modele')) {
  const cles = [...new Set([...process.env.TEXTES.matchAll(/@@I18N (".*")$/gm)].map((m) => JSON.parse(m[1])))];
  writeFileSync(R + 'src/i18n/modele.json', JSON.stringify({ textes: Object.fromEntries(cles.map((c) => [c, ''])),
    glossaire: Object.fromEntries(GLOSSAIRE.map((t) => [t.terme, { terme: '', definition: '', formes: [] }])) }, null, 1) + '\n');
  console.log(`${cles.length} textes`); process.exit();
}
const modele = JSON.parse(lire('src/i18n/modele.json'));
let erreurs = 0, controles = 0;
for (const l of LANGUES) {
  const dire = (m) => { erreurs++; console.error(`${l}/${m}`); };
  for (const c of CHAP) {
    const f = `src/content/traductions/${l}/${c}.mdx`, source = lire(`src/content/chapitres/${c}.mdx`);
    if (!existsSync(R + f)) { dire(`${c} : non traduit`); continue; }
    const trad = lire(f); controles++;
    if (marquer) { (etat[l] ??= {})[c] = empreinte(source); continue; }
    for (const [nom, regle] of Object.entries(REGLES)) { const d = difference(regle(source), regle(trad)); if (d) dire(`${c} : ${nom}, ${d}`); }
    for (const p of ['titre', 'court', 'resume']) if (!new RegExp(`^${p}: .+`, 'm').test(trad.split('\n---')[0])) dire(`${c} : en-tête sans « ${p} »`);
    const oubli = EXEMPLES.map(([fr]) => fr).filter((fr) => fr !== 'court' && fr !== 'rate' && new RegExp(`(?<![\\w-])${fr}(?![\\w-])`).test(corps(trad).replace(/\]\([^)]*\)/g, '')));
    if (oubli.length) dire(`${c} : noms d'exemple français (voir EXEMPLES) : ${oubli.join(', ')}`);
    if (/—|&mdash;/.test(sansCode(trad).replace(/——/g, ''))) dire(`${c} : tiret cadratin`);
    if (etat[l]?.[c] !== empreinte(source)) dire(`${c} : à mettre à jour, le texte français a changé depuis la traduction (ou --marquer oublié)`);
  }
  if (chapitre) continue;
  const { textes = {}, glossaire = {} } = JSON.parse(lire(`src/i18n/${l}.json`));
  for (const cle of Object.keys(modele.textes)) {
    if (!textes[cle]) { dire(`dictionnaire : ${cle}`); continue; }
    const v = (s) => compter([...s.matchAll(/\{\w+\}/g)].map((m) => m[0])).join(), k = (s) => compter([...s.matchAll(/`[^`]+`/g)]).length;
    if (v(cle) !== v(textes[cle])) dire(`dictionnaire, variables : ${cle}`);
    if (k(cle) !== k(textes[cle])) dire(`dictionnaire, nombre de codes entre backticks : ${cle}`);
  }
  for (const cle of Object.keys(textes)) if (!(cle in modele.textes)) dire(`dictionnaire, clé inconnue : ${cle}`);
  const anciens = [];
  for (const t of GLOSSAIRE) {
    const g = glossaire[t.terme];
    if (!g?.terme || !g.definition) { dire(`glossaire : ${t.terme}`); continue; }
    const e = empreinte(t.definition);
    if (marquer) (etat[l] ??= {})[`glossaire ${t.terme}`] = e;
    else if (etat[l]?.[`glossaire ${t.terme}`] !== e) anciens.push(t.terme);
    for (const f of g.formes ?? []) try { new RegExp(`(?:${f})`, 'iu'); } catch { dire(`glossaire, expression invalide : ${f}`); }
  }
  if (anciens.length) dire(`glossaire, ${anciens.length} définitions à mettre à jour : ${anciens.slice(0, 5).join(', ')}${anciens.length > 5 ? '…' : ''}`);
}
if (marquer) { writeFileSync(R + ETAT, JSON.stringify(etat, null, 1) + '\n'); console.log(`${controles} chapitres marqués`); }
else if (erreurs) { console.error(`\n${erreurs} écarts.`); process.exit(1); }
else console.log(`${controles} chapitres traduits, conformes à la source (${LANGUES.join(', ')}).`);
