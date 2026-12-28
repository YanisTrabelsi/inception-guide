// Vérifie que chaque lien interne de dist/ mène à une page (et à une ancre) ou à un fichier existants.
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const racine = new URL('../dist/', import.meta.url).pathname;
const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');
const tous = await readdir(racine, { recursive: true });
const fichiers = tous.filter((f) => f.endsWith('.html'));
const autres = new Set(tous.filter((f) => /\.\w+$/.test(f) && !f.endsWith('.html')).map((f) => base + f));

const pages = new Map();
for (const f of fichiers) {
  const html = await readFile(join(racine, f), 'utf8');
  pages.set(base + relative('.', f).replace(/index\.html$/, ''), {
    ids: new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])),
    liens: [...html.matchAll(/<a\s[^>]*?href="([^"]+)"/g)].map((m) => m[1].replaceAll('&amp;', '&')),
  });
}

const erreurs = [];
let total = 0;
for (const [page, { liens }] of pages) {
  for (const href of liens) {
    if (/^(https?|mailto):/.test(href)) continue;
    total++;
    const url = new URL(href, `http://x${page}`);
    if (autres.has(decodeURIComponent(url.pathname))) continue;
    const cible = pages.get(decodeURIComponent(url.pathname));
    const ancre = decodeURIComponent(url.hash.slice(1));
    if (!cible) erreurs.push(`${page} : page absente, ${href}`);
    else if (ancre && !cible.ids.has(ancre)) erreurs.push(`${page} : ancre absente, ${href}`);
  }
}
if (erreurs.length) {
  console.error([...new Set(erreurs)].join('\n'));
  process.exit(1);
}
console.log(`${total} liens internes valides dans ${pages.size} pages.`);
