/** Exigences du sujet v1.5, reformulées. « page » : numérotation imprimée du PDF. */
export interface Point { id: string; texte: string; page: number | string; commande?: string; /** Ce que la commande montre, ou le résultat attendu. */ resultat?: string }

export const EXIGENCES: { nom: string; points: Point[] }[] = [
  {
    nom: 'Cadre et rendu',
    points: [
      { id: 'vm', texte: 'Tout le projet est réalisé dans une machine virtuelle.', page: '5-6' },
      { id: 'srcs', texte: 'Les fichiers de configuration sont dans un dossier `srcs`.', page: 5 },
      { id: 'makefile', texte: "Un `Makefile` à la racine met en place toute l'application et construit les images via `docker-compose.yml`.", page: 5, commande: 'make', resultat: 'Construit les images, puis lance les conteneurs.' },
      { id: 'compose', texte: '`docker compose` est utilisé.', page: 6, commande: 'docker compose version', resultat: 'Affiche la version de Docker Compose.' },
      { id: 'noms', texte: 'Les noms des dossiers et fichiers rendus sont corrects.', page: 13, commande: 'git ls-files', resultat: 'Liste les fichiers enregistrés dans le dépôt Git.' },
    ],
  },
  {
    nom: 'Images',
    points: [
      { id: 'dockerfiles', texte: 'Un Dockerfile écrit par toi pour chaque service.', page: 6 },
      { id: 'nom-image', texte: 'Chaque image porte le même nom que son service.', page: 6, commande: 'docker images', resultat: 'La colonne `IMAGE` contient `mariadb`, `nginx` et `wordpress`, suivis de leur tag.' },
      { id: 'base', texte: "Chaque image part de l'avant-dernière version stable d'Alpine ou de Debian.", page: 6, commande: 'grep -r ^FROM srcs/requirements', resultat: 'Affiche la première ligne de chaque Dockerfile, qui indique l\'image de départ.' },
      { id: 'pull', texte: "Aucune image prête à l'emploi n'est téléchargée, à part Alpine ou Debian.", page: 6 },
      { id: 'latest', texte: "Le tag `latest` n'apparaît nulle part.", page: 7, commande: 'docker images', resultat: 'Le tag figure après les deux-points, dans la colonne `IMAGE`.' },
      { id: 'mdp-dockerfile', texte: 'Aucun mot de passe dans les Dockerfiles.', page: 7, commande: 'grep -rni passw srcs/requirements/*/Dockerfile', resultat: 'Recherche « passw » dans les Dockerfiles. Ne doit rien afficher.' },
    ],
  },
  {
    nom: 'Conteneurs',
    points: [
      { id: 'dedie', texte: 'Un conteneur dédié par service.', page: 6, commande: 'docker ps', resultat: 'Liste les conteneurs en cours d\'exécution : trois lignes sont attendues.' },
      { id: 'nginx', texte: 'Un conteneur NGINX, en TLS 1.2 ou 1.3 uniquement.', page: 6 },
      { id: 'wp', texte: 'Un conteneur WordPress avec php-fpm, installé et configuré, sans nginx.', page: 6 },
      { id: 'db', texte: 'Un conteneur MariaDB seul, sans nginx.', page: 6 },
      { id: 'restart', texte: 'Les conteneurs redémarrent en cas de crash.', page: 6, commande: "docker inspect -f '{{.HostConfig.RestartPolicy.Name}}' nginx wordpress mariadb", resultat: 'Affiche la règle de redémarrage de chaque conteneur. `no` ne convient pas.' },
      { id: 'boucle', texte: "Aucune commande de démarrage ni script d'entrée ne repose sur une boucle infinie (`tail -f`, `bash`, `sleep infinity`, `while true`).", page: 7, commande: "grep -rnE 'tail -f|sleep infinity|while true' srcs", resultat: 'Recherche ces commandes dans les fichiers du projet. Ne doit rien afficher.' },
    ],
  },
  {
    nom: 'Volumes',
    points: [
      { id: 'vol-db', texte: 'Un volume pour la base de données WordPress.', page: 6, commande: 'docker volume ls', resultat: 'Liste les volumes : `inception_mariadb_data` et `inception_wordpress_data` sont attendus.' },
      { id: 'vol-wp', texte: 'Un second volume pour les fichiers du site.', page: 6 },
      { id: 'nommes', texte: 'Ces deux stockages sont des volumes nommés, pas des bind mounts.', page: 6, commande: "docker inspect -f '{{json .Mounts}}' mariadb", resultat: 'Affiche les volumes montés. Le résultat doit contenir `"Type":"volume"`.' },
      { id: 'data', texte: "Leurs données arrivent dans `/home/login/data` sur l'hôte.", page: '6-7', commande: 'sudo ls /home/wil/data/mariadb /home/wil/data/wordpress', resultat: 'Affiche les fichiers de la base, puis ceux du site.' },
    ],
  },
  {
    nom: 'Réseau et accès',
    points: [
      { id: 'reseau', texte: 'Un réseau Docker relie les conteneurs, et la ligne `network` figure dans `docker-compose.yml`.', page: '6-7', commande: 'docker network ls', resultat: 'Liste les réseaux : `inception_inception` est attendu.' },
      { id: 'host', texte: "Ni `network: host`, ni `--link`, ni `links:`.", page: 7, commande: "grep -nE 'links:|network_mode|host' srcs/docker-compose.yml", resultat: 'Recherche ces mots dans le fichier Compose. Ne doit rien afficher.' },
      { id: '443', texte: "NGINX est le seul point d'entrée, par le port 443 seulement.", page: 7, commande: "docker ps --format 'table {{.Names}}\\t{{.Ports}}'", resultat: 'Affiche les ports de chaque conteneur. Seule la ligne de NGINX contient une flèche, qui indique un port publié.' },
      { id: 'domaine', texte: 'Le domaine `login.42.fr`, avec ton login, pointe vers ton adresse IP locale.', page: 7, commande: 'getent hosts wil.42.fr', resultat: 'Affiche l\'adresse associée au nom : `127.0.0.1`.' },
    ],
  },
  {
    nom: 'WordPress et identifiants',
    points: [
      { id: 'deux-comptes', texte: 'La base WordPress contient deux utilisateurs, dont un administrateur.', page: 7, commande: 'docker exec -u www-data wordpress wp user list', resultat: 'Liste les comptes du site, avec leur rôle.' },
      { id: 'nom-admin', texte: "Le nom de l'administrateur ne contient ni « admin » ni « administrator », avec ou sans majuscule.", page: 7 },
      { id: 'env', texte: "Des variables d'environnement sont utilisées, stockées dans un fichier `.env`.", page: 7, commande: 'cat srcs/.env', resultat: 'Affiche les variables du projet. Aucun mot de passe ne doit y figurer.' },
      { id: 'git', texte: 'Aucun identifiant, mot de passe ou clé dans le dépôt Git, historique compris.', page: '7, 10', commande: 'git log --all --name-only --format= | sort -u', resultat: 'Liste tous les fichiers enregistrés dans Git depuis le début du projet. Ni `.env`, ni `secrets/` ne doivent apparaître.' },
    ],
  },
  {
    nom: 'Documentation',
    points: [
      { id: 'readme', texte: "`README.md` à la racine, en anglais, avec la première ligne en italique imposée par le sujet.", page: 11 },
      { id: 'readme-sections', texte: "Sections Description, Instructions, Resources (dont l'usage de l'IA) et Project description.", page: 11 },
      { id: 'comparaisons', texte: 'Les quatre comparaisons : VM et Docker, secrets et variables, réseau Docker et réseau hôte, volumes et bind mounts.', page: 11 },
      { id: 'user-doc', texte: '`USER_DOC.md` à la racine : services, démarrage, accès, identifiants, vérification.', page: 12 },
      { id: 'dev-doc', texte: '`DEV_DOC.md` à la racine : installation, construction, commandes, stockage des données.', page: 12 },
    ],
  },
];
