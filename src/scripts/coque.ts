import { tc } from '../lib/client';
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

const calme = matchMedia('(prefers-reduced-motion: reduce)');

const prete = () => setTimeout(() => racine.classList.add('prete'), 100);
if (document.readyState === 'complete') prete();
else addEventListener('load', prete);

/* Thème */
$('.theme')?.addEventListener('click', () => {
  const suivant = racine.dataset.theme === 'dark' ? 'light' : 'dark';
  const changer = () => { racine.dataset.theme = suivant; };
  memoire.ecrire('theme', suivant);
  if (document.startViewTransition && !calme.matches) document.startViewTransition(changer);
  else changer();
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

/* Progression de lecture : en CSS quand le navigateur sait la lier au défilement */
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
if (!CSS.supports('animation-timeline: scroll()')) {
  addEventListener('scroll', demander, { passive: true });
  addEventListener('resize', demander);
  progresser();
}

/* Progression totale : la part des chapitres précédents, plus la position dans celui-ci */
const avancement = $<HTMLElement>('.avancement');
if (avancement) {
  const debut = Number(avancement.dataset.debut), part = Number(avancement.dataset.part);
  const jauge = $<HTMLElement>('.jauge span', avancement)!, nombre = $<HTMLElement>('.pourcent', avancement)!;
  const format = new Intl.NumberFormat(racine.lang, { style: 'percent' });
  let prevue = false;
  const avancer = () => {
    prevue = false;
    const hauteur = racine.scrollHeight - innerHeight;
    const valeur = debut + part * (hauteur > 0 ? Math.min(Math.max(scrollY / hauteur, 0), 1) : 1);
    jauge.style.transform = `scaleX(${valeur})`;
    const texte = format.format(valeur);
    if (nombre.textContent !== texte) nombre.textContent = texte;
  };
  const prevoir = () => {
    if (prevue) return;
    prevue = true;
    requestAnimationFrame(avancer);
  };
  addEventListener('scroll', prevoir, { passive: true });
  new ResizeObserver(prevoir).observe(document.body); // un détail ouvert change la hauteur de la page
  avancer();
}

/* Sommaire contextuel : surligne la section en cours */
const liens = $$<HTMLAnchorElement>('.sommaire a');
if (liens.length) {
  const cibles = liens
    .map((a) => ({ a, titre: document.getElementById(decodeURIComponent(a.hash.slice(1))) }))
    .filter((c): c is { a: HTMLAnchorElement; titre: HTMLElement } => c.titre !== null);
  const repere = $<HTMLElement>('.repere')!;
  const cadre = $<HTMLElement>('.sommaire')!;
  let affiche: HTMLElement | undefined;
  let prevu = false;
  const suivre = () => {
    prevu = false;
    const seuil = innerHeight * 0.28;
    let courant = cibles[0];
    for (const c of cibles) if (c.titre.getBoundingClientRect().top <= seuil) courant = c;
    if (scrollY + innerHeight >= racine.scrollHeight - 4) courant = cibles.at(-1)!;
    for (const c of cibles) {
      if (c === courant) c.a.setAttribute('aria-current', 'true');
      else c.a.removeAttribute('aria-current');
    }
    if (courant.a === affiche) return;
    affiche = courant.a;
    repere.style.setProperty('--y', `${affiche.offsetTop}px`);
    repere.style.setProperty('--h', String(affiche.offsetHeight));
    const y = affiche.offsetTop - cadre.scrollTop;
    if (y < 40 || y > cadre.clientHeight - 80) cadre.scrollTo({ top: affiche.offsetTop - cadre.clientHeight / 2 });
  };
  addEventListener('scroll', () => {
    if (!prevu) {
      prevu = true;
      requestAnimationFrame(suivre);
    }
  }, { passive: true });
  suivre();
}

/* Changer de langue garde la section en cours de lecture : les ancres sont communes */
$('#langues')?.addEventListener('toggle', () => {
  const section = $('.sommaire a[aria-current]')?.getAttribute('href') ?? location.hash;
  for (const a of $$<HTMLAnchorElement>('#langues a')) a.hash = scrollY > 200 ? section : '';
});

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
    bouton.textContent = tc('Copié ✓');
    bouton.classList.add('fait');
  } catch {
    bouton.textContent = tc('Échec');
  }
  setTimeout(() => {
    bouton.textContent = tc('Copier');
    bouton.classList.remove('fait');
  }, 1600);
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
  champ.setCustomValidity(correct ? '' : tc('Lettres minuscules, chiffres et tirets.'));
  if (correct) {
    memoire.ecrire('login', login);
    appliquerLogin(login);
  }
});
champ.form!.addEventListener('submit', (e) => e.preventDefault());

/* Une page préparée à l'avance, ou reprise de l'historique, a pu manquer un changement de réglage */
function synchroniser() {
  racine.dataset.theme = memoire.lire('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const login = memoire.lire('login') ?? '';
  if (document.activeElement !== champ) champ.value = login;
  if (login === '' || valide.test(login)) appliquerLogin(login);
}
document.addEventListener('prerenderingchange', () => {
  synchroniser();
  (window as Window & { placerLateral?: () => void }).placerLateral?.();
});
addEventListener('pageshow', (e) => e.persisted && synchroniser());
addEventListener('storage', synchroniser);
