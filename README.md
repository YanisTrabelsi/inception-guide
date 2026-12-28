# Guide Inception

Documentation interactive, en français, du projet **Inception** de 42 : seize chapitres, de la machine virtuelle à la soutenance.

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
| `src/content/chapitres/` | Les seize chapitres, en MDX |
| `src/examples/` | L'infrastructure de référence, affichée telle quelle dans les chapitres |
| `src/data/` | Exigences du sujet (checklist) et glossaire |
| `src/components/` | Notes, fichiers annotés, recherche ; `schemas/` pour les schémas interactifs |
| `src/layouts/Coque.astro` | En-tête, navigation, thème |
| `src/styles/global.css` | Couleurs, typographie, blocs de code |
| `scripts/verifier-liens.mjs` | Contrôle des liens internes |

### Écrire un chapitre

Ces composants sont disponibles sans import :

- `<Exigence page="7">` : contrainte du sujet, avec sa page. À réserver à ce que le PDF dit vraiment.
- `<Choix>`, `<Pratique>`, `<Comprendre>`, `<Piege>`, `<Verifier>` : les autres statuts.
- `<Fichier chemin="…" notes={[['3-5', '…']]} />` : un fichier de `src/examples`, avec des notes liées à ses lignes. Si le fichier change, relis les numéros de lignes.
- `<Sequence acteurs={[…]} etapes={[…]} />` : un diagramme d'échanges.

Un lien interne commence par `/` (`/nginx/#https-et-tls`) : le chemin de base est ajouté tout seul. Écris les exemples avec le login `wil`, que le site remplace par celui du lecteur.

## Les exemples

`src/examples` est un projet complet, construit et lancé en décembre 2026 dans une VM Debian 13 (Docker 29.10, Compose 5.8). Les versions stables de Debian et d'Alpine évoluent : vérifie l'avant-dernière avant de mettre à jour le chapitre 3.

## Sujet

Le PDF du sujet appartient à 42, qui en interdit la diffusion publique. Il est exclu du dépôt par `.gitignore`. Le guide en reformule les exigences et renvoie aux pages.
