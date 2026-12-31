# Guide Inception

Guide en français du projet **Inception** de 42, accessible aux débutants : terminal Linux, fonctionnement du web, Docker, puis réalisation du projet étape par étape. Il est traduit en anglais, en espagnol, en chinois et en coréen.

**Site en ligne : https://yanistrabelsi.github.io/inception-guide/**

Guide indépendant, non affilié à 42.

Site statique : [Astro](https://astro.build), MDX et recherche [Pagefind](https://pagefind.app). Aucun service externe, aucun framework côté client.

## Développer

Node.js 22.23 ou plus récent.

```sh
npm install
npm run dev       # http://localhost:4321, sans la recherche
npm run build     # site complet et index de recherche dans dist/
npm run preview   # sert dist/
npm run check     # types et contenu
npm run links     # liens et ancres internes (après un build)
npm run termes    # aucun mot technique avant son explication (après un build)
npm run traductions  # traductions complètes, conformes et à jour
```

L'index de recherche est créé par `npm run build`. Pour essayer la recherche, utilise `build` puis `preview`.

## Publier sur GitHub Pages

Chaque `push` sur `main` republie le site. Les pull requests sont construites et vérifiées, mais pas publiées.

Pour publier une copie dans un autre dépôt :

1. Crée un dépôt sur GitHub, puis envoie le projet sur la branche `main` :

   ```sh
   git init -b main
   git add .
   git commit -m "Guide Inception"
   git remote add origin git@github.com:<compte>/<depot>.git
   git push -u origin main
   ```

2. Dans le dépôt : **Settings > Pages > Build and deployment > Source : GitHub Actions**.
3. Relance le workflow « Publier sur GitHub Pages » depuis l'onglet **Actions** si le premier passage a eu lieu avant l'étape 2.

Le chemin de base (`/<depot>`) est détecté par le workflow : rien à configurer, même pour un dépôt `<compte>.github.io` ou un domaine personnalisé. Pour reproduire ce cas en local :

```sh
BASE_PATH=/<depot> npm run build && BASE_PATH=/<depot> npm run links
BASE_PATH=/<depot> npm run preview
```

## Organisation

| Chemin | Contenu |
| --- | --- |
| `src/content/chapitres/` | Les chapitres, en MDX. L'ordre de lecture est dans leur en-tête (`ordre`) |
| `src/content/traductions/<langue>/` | Les mêmes chapitres dans les autres langues |
| `src/i18n/` | Interface, checklist, commandes et glossaire traduits, et état des traductions (`sources.json`) |
| `src/examples/` | L'infrastructure de référence, affichée telle quelle dans les chapitres |
| `src/assets/captures/` | Les captures d'écran affichées dans les chapitres. `en/` : celles des versions traduites |
| `src/data/` | Exigences du sujet (checklist), glossaire, explication des commandes, parties du menu |
| `src/components/` | Notes, fichiers annotés, recherche ; `schemas/` pour les schémas interactifs |
| `src/layouts/Coque.astro` | En-tête, navigation, thème |
| `src/styles/global.css` | Couleurs, typographie, blocs de code |
| `scripts/` | Contrôle des liens internes, de l'ordre d'apparition des termes et des traductions |

### Écrire un chapitre

Ces composants sont disponibles sans import :

- `<Exigence page="7">` : contrainte du sujet, avec sa page. À réserver à ce que le PDF dit vraiment.
- `<Faire>` : une étape que le lecteur réalise maintenant.
- `<Choix>`, `<Pratique>`, `<Comprendre>`, `<Piege>`, `<Verifier>` : les autres statuts.
- `<Approfondir titre="…">` : un détail replié, facultatif à la première lecture.
- `<Fichier chemin="…" notes={[['3-5', '…']]} />` : un fichier de `src/examples`, avec des notes liées à ses lignes. Si le fichier change, relis les numéros de lignes.
- `<Sequence acteurs={[…]} etapes={[…]} />` : un diagramme d'échanges.
- `<Capture nom="…" alt="…" reperes={[{ zone: [x, y, largeur, hauteur], texte: '…' }]} />` : une capture de `src/assets/captures` (WebP sans perte, recadrée sur l'utile), avec des repères numérotés. Les zones sont en pixels de l'image ; `cote` place le numéro (`gauche`, `droite`, `haut`, `bas`, `dedans`).

Un lien interne commence par `/` (`/nginx/#le-certificat`) : le chemin de base est ajouté tout seul. Écris les exemples avec le login `wil`, que le site remplace par celui du lecteur.

### Traduire

Le français est la source, à la racine du site. Chaque langue a son adresse (`/en/`, `/es/`, `/zh/`, `/ko/`) et son index de recherche.

- **Chapitres** : `src/content/traductions/<langue>/<chapitre>.mdx`, avec `titre`, `court` et `resume` en en-tête. Titres, composants, commandes et liens suivent le même ordre que le français. Les liens gardent les ancres françaises, communes à toutes les langues.
- **Autres textes** : `src/i18n/<langue>.json`. La clé est le texte français. Un texte manquant arrête le build.
- **Vocabulaire** : le terme employé par les développeurs de la langue, et non sa traduction littérale. Le glossaire de chaque langue fait référence.

Quand un texte français change, `npm run traductions` indique ce qui est à mettre à jour. Après la mise à jour : `npm run traductions -- --marquer <langue> <chapitre>`.

Pour ajouter une langue : complète `LANGUES` dans `src/lib/i18n.ts`, copie `src/i18n/modele.json` sous le nom `<langue>.json`, puis traduis les chapitres.

### Refaire les captures

Les écrans se photographient dans des machines temporaires, sans rien installer sur l'ordinateur :

- **Installateur Debian et avertissement de Firefox** : une VM QEMU, dont l'écran s'enregistre avec la commande QMP `screendump`.
- **Réglages de Firefox** : une copie temporaire de Firefox, avec un profil neuf, lancée avec `--headless --marionette` et la variable `MOZ_REMOTE_ALLOW_SYSTEM_ACCESS=1`, nécessaire pour photographier la page des paramètres.
- **VirtualBox** : son interface s'ouvre dans une VM Debian `amd64`, sur un écran virtuel (Xvfb et openbox). Elle permet de créer et de configurer une machine, mais pas de la démarrer. Si elle plante au deuxième lancement, supprime `~/.config/VirtualBox` dans cette VM.

### Rester accessible aux débutants

Deux contrôles automatiques, exécutés aussi avant chaque publication :

- **Aucun mot technique avant son explication.** `src/data/glossaire.ts` indique où chaque terme est expliqué. `npm run termes` échoue si un chapitre l'emploie plus tôt. Dans les chapitres suivants, le terme devient cliquable et affiche sa définition.
- **Aucune commande sans explication.** Sous chaque bloc ou fichier qui contient des commandes (terminal, script, Dockerfile, Makefile, healthcheck), le site explique chaque commande, option et symbole à partir de `src/data/commandes.ts`. Une option abrégée y est accompagnée du mot anglais entier (`-i`, *interactive*), et des options réunies (`-it`) sont séparées. S'il manque une entrée, la construction s'arrête et dit laquelle.

Pour ajouter un terme ou une commande, complète ces fichiers.

Ces contrôles ne voient pas le reste. À vérifier à la relecture : **tout ce que le lecteur doit cocher, choisir, saisir ou lire est accompagné d'une courte phrase qui dit ce que c'est**. Cela concerne les cases et les boutons d'un logiciel, les noms de paquets, les colonnes et les messages d'un résultat, et les paramètres d'un fichier.

### Style de rédaction

- Ton sobre et direct, tutoiement uniquement pour les consignes. Phrases courtes, une idée par phrase.
- Le terme technique exact, défini à sa première apparition : « construire une image », « monter un volume », « publier un port ».
- Le mot réellement employé par les développeurs, même en anglais : pipe, daemon, prompt, snapshot, healthcheck, restart policy, entrypoint, bind mount, handshake, hash, backslash. Pas de traduction littérale (« tube », « instantané »). Quand le mot français est courant (noyau, couche, dépôt, code de sortie), il est gardé, avec le mot anglais entre parenthèses à sa première apparition.
- VirtualBox est le seul hyperviseur présenté. Le sujet ne l'impose pas : ne pas l'écrire dans un encadré « Exigé par le sujet ».
- Pas de métaphore filée, de formule orale ni de phrase qui commente le guide ou le niveau du lecteur.

## Les exemples

`src/examples` est un projet complet, construit et lancé en décembre 2026 dans une VM Debian 13 (Docker 29.10, Compose 5.8). Les captures viennent de VirtualBox 7.2.24, de l'installateur de Debian 13.8, de Firefox ESR 153 et de Firefox 162, en décembre 2026. Le parcours du lecteur (Debian sans bureau, SSH, tunnel, Firefox) a été suivi en entier dans une VM QEMU, avec la même redirection de port que dans VirtualBox. Les versions stables de Debian et d'Alpine évoluent : vérifie l'avant-dernière avant de mettre à jour le chapitre « Construire une image avec un Dockerfile ».

## Sujet

Le PDF du sujet appartient à 42, qui en interdit la diffusion publique. Il est exclu du dépôt par `.gitignore`. Le guide en reformule les exigences et renvoie aux pages.
