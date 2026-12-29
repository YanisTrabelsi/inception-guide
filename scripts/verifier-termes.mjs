// Vérifie qu'aucun mot du glossaire n'apparaît dans un chapitre avant l'endroit où il est expliqué.
import { readdir, readFile } from 'node:fs/promises';
import { occurrences } from '../src/lib/termes.ts';

/** Emplois volontaires : le mot est annoncé (« on verra… ») ou pris dans son sens courant. */
const TOLERES = {
  introduction: ['Terminal', 'Linux', 'Secret', 'Service'], // noms des parties, et « si tu connais déjà… »
  'machine-virtuelle': ['Root', 'HTTP', 'Image', 'Paquet', 'Serveur', 'Port', 'Signal'], // expliqués sur place, ou libellés de l'installateur Debian et de VirtualBox
  virtualisation: ['Dépôt Git'], // « dépôt » de paquets
  docker: ['Service', 'PHP-FPM'], // expliqués sur place
};

const racine = new URL('../', import.meta.url);
const dossier = new URL('src/content/chapitres/', racine);
const ordre = [];
for (const f of (await readdir(dossier)).filter((f) => f.endsWith('.mdx'))) {
  ordre.push([Number((await readFile(new URL(f, dossier), 'utf8')).match(/^ordre: (\d+)/m)[1]), f.replace('.mdx', '')]);
}
ordre.sort((a, b) => a[0] - b[0]);
const rang = new Map(ordre.map(([, id], i) => [id, i]));

const erreurs = [];
let total = 0;
for (const [, id] of ordre) {
  if (id === 'glossaire') continue;
  const page = await readFile(new URL(`dist/${id}/index.html`, racine), 'utf8');
  const debut = page.indexOf('<div class="prose"');
  if (debut === -1) throw new Error(`${id} : texte du chapitre introuvable`);
  // Les définitions des termes sont rangées à la fin de l'article : elles ne comptent pas
  const html = page.slice(debut, Math.min(...['<div popover', '</article>'].map((b) => page.indexOf(b, debut)).filter((i) => i > 0)));
  const vus = new Set();
  for (const { terme, mot, position } of occurrences(html)) {
    total++;
    const [, chapitre, ancre] = terme.lien.match(/^\/([^/]+)\/(?:#(.*))?$/);
    const section = ancre && chapitre === id ? html.indexOf(`id="${ancre}"`) : 0;
    if (section === -1) throw new Error(`${terme.terme} : section introuvable, ${terme.lien}`);
    const avant = rang.get(chapitre) > rang.get(id) || (chapitre === id && position < section);
    if (!avant || vus.has(terme) || TOLERES[id]?.includes(terme.terme)) continue;
    vus.add(terme);
    const extrait = html.slice(Math.max(0, position - 90), position + mot.length + 40).replace(/<[^>]*>?|^[^<]*>/g, '').replace(/\s+/g, ' ');
    erreurs.push(`${id} : « ${mot} » (expliqué dans ${terme.lien})\n    …${extrait}…`);
  }
}
if (!total) throw new Error('Aucun terme trouvé : le contrôle ne lit plus les pages.');
if (erreurs.length) {
  console.error(erreurs.join('\n'));
  console.error(`\n${erreurs.length} mots employés trop tôt.`);
  process.exit(1);
}
console.log(`${total} emplois de termes techniques, tous après leur explication.`);
