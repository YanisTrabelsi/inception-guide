const racine = document.documentElement;
const $ = <T extends Element>(s: string, p: ParentNode = document) => p.querySelector<T>(s);
const $$ = <T extends Element>(s: string, p: ParentNode = document) => [...p.querySelectorAll<T>(s)];

const memoire = {
  lire(cle: string) {
    try { return localStorage.getItem(cle); } catch { return null; }
  },
  ecrire(cle: string, valeur: string) {
    try { localStorage.setItem(cle, valeur); } catch { /* stockage indisponible */ }
  },
};

/* Thème */
$('.theme')?.addEventListener('click', () => {
  const suivant = racine.dataset.theme === 'dark' ? 'light' : 'dark';
  racine.dataset.theme = suivant;
  memoire.ecrire('theme', suivant);
});

/* Navigation mobile */
const lateral = $<HTMLElement>('.lateral')!;
const menu = $<HTMLButtonElement>('.menu')!;
const voile = $<HTMLElement>('.voile')!;
function basculerMenu(ouvert: boolean) {
  lateral.classList.toggle('ouvert', ouvert);
  voile.hidden = !ouvert;
  menu.setAttribute('aria-expanded', String(ouvert));
  if (ouvert) $<HTMLAnchorElement>('a[aria-current], a', lateral)?.focus();
}
menu.addEventListener('click', () => basculerMenu(!lateral.classList.contains('ouvert')));
voile.addEventListener('click', () => basculerMenu(false));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lateral.classList.contains('ouvert')) {
    basculerMenu(false);
    menu.focus();
  }
});
const actif = $<HTMLElement>('a[aria-current]', lateral);
if (actif) lateral.scrollTop = actif.offsetTop - lateral.clientHeight / 2;

/* Progression de lecture */
const barre = $<HTMLElement>('.progression')!;
let attente = false;
function progresser() {
  attente = false;
  const total = racine.scrollHeight - innerHeight;
  barre.style.transform = `scaleX(${total > 0 ? Math.min(scrollY / total, 1) : 0})`;
}
const demander = () => {
  if (!attente) {
    attente = true;
    requestAnimationFrame(progresser);
  }
};
addEventListener('scroll', demander, { passive: true });
addEventListener('resize', demander);
progresser();

/* Sommaire contextuel : surligne la section en cours */
const liens = $$<HTMLAnchorElement>('.sommaire a');
if (liens.length) {
  const cibles = liens
    .map((a) => ({ a, titre: document.getElementById(decodeURIComponent(a.hash.slice(1))) }))
    .filter((c): c is { a: HTMLAnchorElement; titre: HTMLElement } => c.titre !== null);
  const suivre = () => {
    const seuil = innerHeight * 0.28;
    let courant = cibles[0];
    for (const c of cibles) if (c.titre.getBoundingClientRect().top <= seuil) courant = c;
    if (scrollY + innerHeight >= racine.scrollHeight - 4) courant = cibles.at(-1)!;
    for (const c of cibles) {
      if (c === courant) c.a.setAttribute('aria-current', 'true');
      else c.a.removeAttribute('aria-current');
    }
  };
  addEventListener('scroll', () => requestAnimationFrame(suivre), { passive: true });
  suivre();
}

/* Copie */
document.addEventListener('click', async (e) => {
  const bouton = (e.target as Element).closest<HTMLButtonElement>('.copier');
  if (!bouton) return;
  const code = $('pre code', bouton.closest('.code')!)?.textContent ?? '';
  const texte = bouton.closest('.code')?.getAttribute('data-langage') === 'console'
    ? code.split('\n').filter((l) => l.startsWith('$ ')).map((l) => l.slice(2)).join('\n')
    : code;
  try {
    await navigator.clipboard.writeText(texte);
    bouton.textContent = 'Copié';
  } catch {
    bouton.textContent = 'Échec';
  }
  setTimeout(() => (bouton.textContent = 'Copier'), 1600);
});

/* Login : remplace « wil » (login d'exemple du sujet) dans tout le code affiché */
const champ = $<HTMLInputElement>('#login')!;
const valide = /^[a-z][a-z0-9-]{0,15}$/;
const originaux: [Text, string][] = [];
for (const code of $$('code:not([data-fixe]), [data-login]')) {
  const parcours = document.createTreeWalker(code, NodeFilter.SHOW_TEXT);
  while (parcours.nextNode()) {
    const noeud = parcours.currentNode as Text;
    if (/\bwil\b|wil_/.test(noeud.data)) originaux.push([noeud, noeud.data]);
  }
}
function appliquerLogin(login: string) {
  for (const [noeud, texte] of originaux) {
    noeud.data = texte.replace(/\bwil(?=\b|_)/g, login || 'wil');
  }
}
champ.value = memoire.lire('login') ?? '';
if (valide.test(champ.value)) appliquerLogin(champ.value);
champ.addEventListener('input', () => {
  const login = champ.value.trim().toLowerCase();
  const correct = login === '' || valide.test(login);
  champ.setCustomValidity(correct ? '' : 'Lettres minuscules, chiffres et tirets.');
  if (correct) {
    memoire.ecrire('login', login);
    appliquerLogin(login);
  }
});
champ.form!.addEventListener('submit', (e) => e.preventDefault());
