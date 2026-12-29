/**
 * Explication de chaque commande montrée dans le guide. Le site refuse de se construire si une commande,
 * une sous-commande ou une option affichée n'a pas d'entrée ici.
 */
export interface Fiche {
  role: string;
  options?: Record<string, string>;
  /** Options suivies d'une valeur (`--name site`). */
  valeur?: string[];
  /** A des sous-commandes, décrites chacune dans leur propre entrée. */
  sous?: boolean;
  /** Après ce nombre d'arguments, la suite est une autre commande (`docker exec nom …`). */
  puis?: number;
  /** Options suivies d'un petit script (`sh -c '…'`). */
  script?: string[];
}

const FORMAT = "Choisit ce qui est affiché, avec un modèle entre `{{` et `}}`.";
const FICHIER_COMPOSE = "Indique où se trouve le fichier `docker-compose.yml`.";

export const COMMANDES: Record<string, Fiche> = {
  // Terminal
  whoami: { role: "Affiche ton nom d'utilisateur." },
  echo: { role: 'Affiche un texte.' },
  printf: { role: 'Écrit un texte en respectant un modèle.' },
  pwd: { role: 'Affiche le dossier courant.' },
  ls: { role: "Liste le contenu d'un dossier.", options: { '-l': 'Affiche les détails : droits, propriétaire, taille, date.', '-a': 'Affiche aussi les fichiers cachés.' } },
  cd: { role: 'Change de dossier.' },
  mkdir: { role: 'Crée un dossier.', options: { '-p': "Crée aussi les dossiers intermédiaires, sans erreur s'ils existent déjà." } },
  cat: { role: "Affiche le contenu d'un fichier." },
  nano: { role: 'Ouvre un fichier dans un éditeur de texte. Ctrl + O enregistre, Ctrl + X quitte.' },
  cp: { role: 'Copie un fichier.' },
  mv: { role: 'Déplace ou renomme un fichier.' },
  rm: { role: 'Supprime définitivement un fichier.', options: { '-r': 'Supprime un dossier et tout son contenu.', '-rf': 'Supprime un dossier et tout son contenu, sans demander confirmation.' } },
  sudo: { role: "Exécute la commande qui suit avec les droits d'administrateur.", puis: 0 },
  chmod: { role: "Change les droits d'un fichier.", options: {} },
  usermod: { role: 'Modifie un compte utilisateur.', options: { '-aG': 'Ajoute le compte à un groupe, sans le retirer des autres.' } },
  sleep: { role: 'Attend le nombre de secondes indiqué.' },
  ps: { role: 'Liste des processus.', options: { '-o': 'Choisit les colonnes à afficher.' }, valeur: ['-o'] },
  kill: { role: 'Envoie un signal à un processus : par défaut, SIGTERM.', options: { '-9': 'Envoie SIGKILL à la place.' } },
  grep: {
    role: 'Affiche uniquement les lignes qui contiennent un texte. `^` désigne le début de la ligne.',
    options: { '-c': 'Compte les lignes au lieu de les afficher.', '-F': 'Cherche le texte exact.', '-f': 'Lit le texte à chercher dans un fichier.' }, valeur: ['-f'],
  },
  tee: { role: "Écrit le texte reçu dans un fichier.", options: { '-a': 'Ajoute à la fin du fichier, sans remplacer son contenu.' } },
  file: { role: 'Affiche le type d\'un fichier.' },
  ss: { role: 'Liste les programmes qui écoutent sur un port.', options: { '-tlnp': 'Affiche uniquement les ports en écoute, avec le nom du programme.' } },
  getent: { role: "Interroge les bases de noms du système. Avec `hosts`, affiche l'adresse IP associée à un nom." },
  hostname: { role: 'Affiche le nom de la machine.', options: { '-I': 'Affiche ses adresses IP.' } },
  './bonjour.sh': { role: 'Exécute le script `bonjour.sh` du dossier courant.' },
  exit: { role: 'Quitte le shell.' },
  ssh: { role: "Ouvre une connexion à une autre machine. Le nom du compte se place avant `@`, l'adresse de la machine après.", options: { '-p': 'Le port à utiliser.', '-D': "Ouvre un tunnel, dont l'entrée est ce port de ton ordinateur." }, valeur: ['-p', '-D'] },
  bash: { role: 'Ouvre un shell.' },
  sh: { role: 'Lance un shell.', options: { '-c': 'Exécute les commandes indiquées entre guillemets simples.' }, script: ['-c'] },

  // Paquets
  'apt-get': { role: 'Installe des paquets Debian.', sous: true },
  'apt-get update': { role: 'Met à jour la liste des paquets disponibles.' },
  'apt-get install': { role: 'Installe des paquets.', options: { '-y': 'Répond oui à toutes les questions.' } },
  install: { role: 'Crée ici un dossier avec des droits définis.', options: { '-m': 'Définit les droits.', '-d': 'Crée un dossier.' }, valeur: ['-m'] },
  '.': { role: "Charge les variables définies dans un fichier." },
  dpkg: { role: 'Outil de gestion des paquets Debian.', options: { '--print-architecture': 'Affiche le type de processeur : `amd64` ou `arm64`.' } },

  // Web
  curl: {
    role: "Envoie une requête et affiche la réponse, sans navigateur.",
    options: {
      '-I': 'Affiche uniquement le code et les en-têtes.', '-s': "N'affiche pas la progression.", '-k': 'Accepte un certificat auto-signé.',
      '-kI': 'Accepte un certificat auto-signé, et affiche uniquement le code et les en-têtes.',
      '-fsSL': "N'affiche pas la progression, suit les redirections et s'arrête en cas d'erreur.", '-o': 'Enregistre la réponse dans un fichier.',
    }, valeur: ['-o'],
  },
  python3: { role: 'Lance un programme Python.', options: { '-m': 'Exécute un module fourni avec Python, ici un serveur web.' }, valeur: ['-m'] },
  openssl: { role: 'Ensemble d\'outils de chiffrement.', sous: true },
  'openssl rand': { role: 'Génère des caractères aléatoires.', options: { '-hex': "Utilise des chiffres et des lettres de `a` à `f`. Le nombre indique la longueur, en paires de caractères." }, valeur: ['-hex'] },
  'openssl s_client': {
    role: 'Ouvre une connexion TLS et affiche ses caractéristiques.',
    options: {
      '-connect': "L'adresse et le port à joindre.", '-tls1_1': "Utilise uniquement TLS 1.1.", '-tls1_2': "Utilise uniquement TLS 1.2.", '-tls1_3': "Utilise uniquement TLS 1.3.",
      '-cipher': "Définit les méthodes de chiffrement. `SECLEVEL=0` autorise les plus anciennes, nécessaires à ce test.",
    }, valeur: ['-connect', '-cipher'],
  },
  'openssl x509': {
    role: 'Lit un certificat.',
    options: { '-noout': "N'affiche pas le certificat lui-même.", '-subject': 'Affiche son titulaire.', '-dates': 'Affiche ses dates de validité.', '-ext': 'Affiche une information précise, ici les noms de domaine couverts.' }, valeur: ['-ext'],
  },

  // Docker
  docker: { role: 'Transmet une instruction à Docker.', sous: true },
  'docker run': {
    role: 'Crée un conteneur à partir d\'une image, et le lance.',
    options: {
      '--rm': "Supprime le conteneur dès qu'il s'arrête.", '-it': 'Permet d\'interagir avec le programme au clavier.', '-d': 'Lance le conteneur en arrière-plan.',
      '--name': 'Donne un nom au conteneur.', '-p': 'Publie un port : à gauche celui de la machine, à droite celui du conteneur.',
      '-v': 'Monte un volume : à gauche son nom, à droite le dossier du conteneur.', '--network': 'Connecte le conteneur à ce réseau.',
      '-e': "Définit une variable d'environnement dans le conteneur.", '--entrypoint': "Remplace le script entrypoint par ce programme.",
    }, valeur: ['--name', '-p', '-v', '--network', '-e', '--entrypoint'], puis: 1,
  },
  'docker ps': { role: "Liste les conteneurs en cours d'exécution.", options: { '-a': 'Affiche aussi les conteneurs arrêtés.', '--format': FORMAT }, valeur: ['--format'] },
  'docker logs': { role: 'Affiche les logs du conteneur.', options: { '-f': 'Affiche les nouvelles lignes en continu, jusqu\'à Ctrl + C.', '--tail': "Affiche uniquement les dernières lignes." }, valeur: ['--tail'] },
  'docker exec': { role: "Exécute une commande dans un conteneur en cours d'exécution.", options: { '-it': 'Permet d\'interagir avec le programme au clavier.', '-u': "Définit l'utilisateur qui exécute la commande." }, valeur: ['-u'], puis: 1 },
  'docker stop': { role: 'Arrête un conteneur.' },
  'docker rm': { role: 'Supprime un conteneur arrêté.', options: { '-f': "L'arrête d'abord s'il est en cours d'exécution." } },
  'docker images': { role: 'Liste les images présentes sur la machine.' },
  'docker build': { role: 'Construit une image à partir du Dockerfile du dossier indiqué. `.` désigne le dossier courant.', options: { '-t': "Définit le nom et le tag de l'image." }, valeur: ['-t'] },
  'docker inspect': { role: "Affiche les informations d'un conteneur.", options: { '-f': FORMAT }, valeur: ['-f'] },
  'docker volume': { role: 'Gère les volumes.', sous: true },
  'docker volume create': { role: 'Crée un volume.' },
  'docker volume rm': { role: 'Supprime un volume et son contenu.' },
  'docker volume ls': { role: 'Liste les volumes.' },
  'docker volume inspect': { role: "Affiche les informations d'un volume.", options: { '-f': FORMAT }, valeur: ['-f'] },
  'docker network': { role: 'Gère les réseaux.', sous: true },
  'docker network create': { role: 'Crée un réseau.' },
  'docker network rm': { role: 'Supprime un réseau.' },
  'docker network ls': { role: 'Liste les réseaux.' },
  'docker compose': { role: 'Gère les conteneurs décrits dans `docker-compose.yml`.', sous: true, options: { '-f': FICHIER_COMPOSE }, valeur: ['-f'] },
  'docker compose version': { role: 'Affiche la version de Docker Compose.' },
  'docker compose up': {
    role: "Crée et lance les conteneurs nécessaires. Un nom de service limite l'action à ce service.",
    options: { '-d': 'Lance les conteneurs en arrière-plan.', '--build': "Construit d'abord les images.", '--wait': 'Attend la réussite des healthchecks.' },
  },
  'docker compose build': { role: "Construit les images. Un nom de service limite l'action à ce service." },
  'docker compose down': { role: 'Arrête et supprime les conteneurs et le réseau.', options: { '-v': 'Supprime aussi les volumes.' } },
  'docker compose ps': { role: "Affiche l'état des conteneurs du projet.", options: { '--format': FORMAT }, valeur: ['--format'] },
  'docker compose config': { role: 'Vérifie le fichier et l\'affiche après remplacement des variables.', options: { '--quiet': "N'affiche rien si tout est correct." } },

  // Dans les conteneurs du projet
  nginx: { role: 'Le programme NGINX.', options: { '-t': 'Vérifie la configuration sans démarrer.' } },
  mariadb: { role: 'Client en ligne de commande de MariaDB.', options: { '-u': 'Le compte à utiliser.', '-p': 'Son mot de passe, écrit sans espace après l\'option.', '-e': 'Exécute cette instruction SQL, puis quitte.' }, valeur: ['-e'] },
  php: { role: 'Exécute du code PHP.', options: { '-r': 'Le code à exécuter.' }, valeur: ['-r'] },
  wp: { role: 'Lance WP-CLI, qui administre WordPress.', sous: true },
  'wp user': { role: 'Gère les comptes du site.', sous: true },
  'wp user list': { role: 'Liste les comptes.', options: { '--fields': 'Choisit les colonnes.' } },
  'wp option': { role: 'Gère les réglages du site.', sous: true },
  'wp option update': { role: "Change la valeur d'un réglage." },
  id: { role: "Affiche les numéros d'un utilisateur et de ses groupes." },

  // Git et make
  git: { role: "Gère l'historique des versions d'un dossier.", sous: true },
  'git init': { role: 'Crée un dépôt Git dans le dossier courant.' },
  'git status': { role: 'Affiche les fichiers nouveaux ou modifiés.', options: { '--short': 'Affiche une liste courte.', '-uall': 'Affiche chaque nouveau fichier, et non seulement son dossier.' } },
  'git add': { role: 'Ajoute des fichiers au prochain commit. `.` désigne tout le dossier.' },
  'git commit': { role: 'Enregistre un commit.', options: { '-m': 'Le message qui le décrit.' }, valeur: ['-m'] },
  'git push': { role: 'Envoie les commits au serveur.' },
  'git clone': { role: "Télécharge une copie complète d'un dépôt." },
  'git config': { role: 'Configure Git.', options: { '--global': 'Applique le paramètre à tous les projets.' } },
  make: { role: 'Exécute une règle du Makefile. Sans nom, la première.' },
};

/** Symboles du shell : [reconnaissance, affichage, explication]. */
export const SYMBOLES: [RegExp, string, string][] = [
  [/\s&&\s/, '&&', 'Exécute la commande suivante uniquement si la précédente a réussi.'],
  [/\s\|\s/, '|', "Le pipe : transmet le résultat de la commande de gauche à celle de droite."],
  [/\s>>\s/, '>>', 'Ajoute le résultat à la fin du fichier.'],
  [/\s>\s(?!\/dev\/null)/, '>', 'Écrit le résultat dans le fichier, en remplaçant son contenu.'],
  [/<<\w/, '<<', "Transmet à la commande toutes les lignes suivantes, jusqu'au mot indiqué."],
  [/\s<\s\/dev\/null/, '< /dev/null', "Fournit une entrée vide, pour que la commande n'attende pas de saisie."],
  [/2>&1/, '2>&1', "Envoie la sortie d'erreur au même endroit que les résultats."],
  [/2>\/dev\/null/, '2>/dev/null', 'Masque les messages d\'erreur.'],
  [/> \/dev\/null(?! <)/, '> /dev/null', "Masque le résultat."],
  [/\$\(/, '$(…)', 'Exécute la commande entre parenthèses et la remplace par son résultat.'],
  [/\s&\s*$/m, '&', 'Lance la commande sans bloquer le terminal.'],
  [/\$\?/, '$?', 'Le code de sortie de la commande précédente.'],
  [/\/\*(\s|$)/, '*', "Tous les fichiers du dossier."],
  [/\{\w+,/, '{a,b}', 'Répète le mot une fois pour chaque élément entre accolades.'],
  [/\$USER\b/, '$USER', "Ton nom d'utilisateur."],
];
