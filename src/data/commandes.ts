/**
 * Explication de chaque commande montrée dans le guide. Le site refuse de se construire si une commande,
 * une sous-commande ou une option affichée n'a pas d'entrée ici.
 */
/** Une explication, précédée si besoin du mot anglais que l'option abrège : `-i` pour « interactive ». */
export type Role = string | [mot: string, role: string];
export interface Fiche {
  role: string;
  /** Une option par entrée. Des lettres réunies (`-it`) sont séparées automatiquement. */
  options?: Record<string, Role>;
  /** Arguments fixes à expliquer (`chmod +x`). */
  mots?: Record<string, Role>;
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
  ls: { role: "Liste le contenu d'un dossier.", options: { '-l': ['long', 'Affiche les détails : droits, propriétaire, taille, date.'], '-a': ['all', 'Affiche aussi les fichiers cachés.'] } },
  cd: { role: 'Change de dossier.' },
  mkdir: { role: 'Crée un dossier.', options: { '-p': ['parents', "Crée aussi les dossiers intermédiaires, sans erreur s'ils existent déjà."] } },
  cat: { role: "Affiche le contenu d'un fichier." },
  nano: { role: 'Ouvre un fichier dans un éditeur de texte. Ctrl + O enregistre, Ctrl + X quitte.' },
  cp: { role: 'Copie un fichier.' },
  mv: { role: 'Déplace ou renomme un fichier.' },
  rm: { role: 'Supprime définitivement un fichier.', options: { '-r': ['recursive', 'Supprime un dossier et tout son contenu.'], '-f': ['force', "Ne demande pas de confirmation, et n'affiche pas d'erreur si le fichier n'existe pas."] } },
  sudo: { role: "Exécute la commande qui suit avec les droits d'administrateur.", puis: 0 },
  chmod: {
    role: "Change les droits d'un fichier.",
    mots: {
      '+x': ['execute', "Ajoute le droit d'exécuter le fichier."], 'a+r': ['all, read', 'Ajoute le droit de lecture pour tous les utilisateurs.'],
      '600': 'Autorise le propriétaire à lire et à modifier le fichier (6), et retire tout droit au groupe (0) et aux autres (0).',
    },
  },
  usermod: { role: 'Modifie un compte utilisateur.', options: { '-a': ['append', 'Conserve les groupes dont le compte fait déjà partie.'], '-G': ['groups', 'Ajoute le compte au groupe indiqué ensuite.'] } },
  sleep: { role: 'Attend le nombre de secondes indiqué.' },
  ps: { role: 'Liste des processus.', options: { '-o': 'Choisit les colonnes à afficher.' }, valeur: ['-o'] },
  kill: { role: 'Envoie un signal à un processus : par défaut, SIGTERM.', options: { '-9': 'Envoie SIGKILL à la place : 9 est le numéro de ce signal.' } },
  grep: {
    role: 'Affiche uniquement les lignes qui contiennent un texte. `^` désigne le début de la ligne.',
    options: { '-c': ['count', 'Compte les lignes au lieu de les afficher.'], '-F': ['fixed', 'Cherche le texte exact.'], '-f': ['file', 'Lit le texte à chercher dans un fichier.'] }, valeur: ['-f'],
  },
  tee: { role: "Écrit le texte reçu dans un fichier.", options: { '-a': ['append', 'Ajoute à la fin du fichier, sans remplacer son contenu.'] } },
  file: { role: 'Affiche le type d\'un fichier.' },
  ss: { role: 'Liste les programmes qui écoutent sur un port.', options: { 
    '-t': ['tcp', 'Affiche uniquement les ports TCP.'], '-l': ['listening', 'Affiche uniquement les ports en écoute.'],
    '-n': ['numeric', 'Affiche le numéro du port, et non le nom du service.'], '-p': ['processes', 'Affiche le programme qui utilise chaque port.'],
   } },
  getent: { role: "Interroge les bases de noms du système. Avec `hosts`, affiche l'adresse IP associée à un nom." },
  hostname: { role: 'Affiche le nom de la machine.', options: { '-I': "Affiche ses adresses IP. Son nom complet est `--all-ip-addresses`." } },
  './bonjour.sh': { role: 'Exécute le script `bonjour.sh` du dossier courant.' },
  './hello.sh': { role: 'Exécute le script `bonjour.sh` du dossier courant.' }, // nom du même script dans les traductions
  exit: { role: 'Quitte le shell.' },
  ssh: { role: "Ouvre une connexion à une autre machine. Le nom du compte se place avant `@`, l'adresse de la machine après.", options: { '-p': ['port', 'Le port à utiliser.'], '-D': ['dynamic', "Ouvre un tunnel, dont l'entrée est ce port de ton ordinateur."] }, valeur: ['-p', '-D'] },
  bash: { role: 'Ouvre un shell.' },
  sh: { role: 'Lance un shell.', options: { '-c': ['command', 'Exécute les commandes indiquées entre guillemets simples.'] }, script: ['-c'] },

  // Paquets
  'apt-get': { role: 'Installe des paquets Debian.', sous: true },
  'apt-get update': { role: 'Met à jour la liste des paquets disponibles.' },
  'apt-get install': { role: 'Installe des paquets.', options: { '-y': ['yes', 'Répond oui à toutes les questions.'], '--no-install-recommends': "N'installe pas les paquets recommandés mais non nécessaires." } },

  // Web
  curl: {
    role: "Envoie une requête et affiche la réponse, sans navigateur.",
    options: {
      '-I': "Affiche uniquement le code et les en-têtes. Son nom complet est `--head`.", '-s': ['silent', "N'affiche pas la progression."], '-k': "Accepte un certificat auto-signé. Son nom complet est `--insecure`.",
      '-f': ['fail', "S'arrête en erreur si le serveur répond par un code d'erreur, au lieu d'enregistrer sa réponse."],
      '-S': ['show error', "Affiche tout de même les erreurs lorsque `-s` est utilisée."], '-L': ['location', 'Suit les redirections, jusqu\'à l\'adresse finale.'], '-o': ['output', 'Enregistre la réponse dans un fichier.'],
    }, valeur: ['-o'],
  },
  python3: { role: 'Lance un programme Python.', options: { '-m': ['module', 'Exécute un module fourni avec Python, ici un serveur web.'] }, valeur: ['-m'] },
  openssl: { role: 'Ensemble d\'outils de chiffrement.', sous: true },
  'openssl rand': { role: 'Génère des caractères aléatoires.', options: { '-hex': ['hexadecimal', "Utilise des chiffres et des lettres de `a` à `f`. Le nombre indique la longueur, en paires de caractères."] }, valeur: ['-hex'] },
  'openssl s_client': {
    role: 'Ouvre une connexion TLS et affiche ses caractéristiques.',
    options: {
      '-connect': "L'adresse et le port à joindre.", '-tls1_1': "Utilise uniquement TLS 1.1.", '-tls1_2': "Utilise uniquement TLS 1.2.", '-tls1_3': "Utilise uniquement TLS 1.3.",
      '-cipher': "Définit les méthodes de chiffrement. `SECLEVEL=0` autorise les plus anciennes, nécessaires à ce test.",
    }, valeur: ['-connect', '-cipher'],
  },
  'openssl x509': {
    role: 'Lit un certificat.',
    options: { '-noout': ['no output', "N'affiche pas le certificat lui-même."], '-subject': 'Affiche son titulaire.', '-dates': 'Affiche ses dates de validité.', '-ext': ['extension', 'Affiche une information précise, ici les noms de domaine couverts.'] }, valeur: ['-ext'],
  },

  // Docker
  docker: { role: 'Transmet une instruction à Docker.', sous: true },
  'docker run': {
    role: "Crée un conteneur et le lance. Le premier mot après les options est le nom de l'image. La suite, s'il y en a une, est la commande à exécuter dans le conteneur.",
    options: {
      '--rm': ['remove', "Supprime le conteneur dès qu'il s'arrête."], '-i': ['interactive', "Garde l'entrée du programme ouverte : il reçoit ce que tu écris au clavier."],
      '-t': ['tty', "Donne au programme un terminal, appelé TTY sous Linux : le shell affiche alors son prompt."], '-d': ['detach', 'Lance le conteneur en arrière-plan.'],
      '--name': 'Donne un nom au conteneur.', '-p': ['publish', 'Publie un port : à gauche celui de la machine, à droite celui du conteneur.'],
      '-v': ['volume', 'Monte un volume : à gauche son nom, à droite le dossier du conteneur.'], '--network': 'Connecte le conteneur à ce réseau.',
      '-e': ['environment', "Définit une variable d'environnement dans le conteneur."], '--entrypoint': "Remplace le script entrypoint par ce programme.",
    }, valeur: ['--name', '-p', '-v', '--network', '-e', '--entrypoint'], puis: 1,
  },
  'docker ps': { role: "Liste les conteneurs en cours d'exécution.", options: { '-a': ['all', 'Affiche aussi les conteneurs arrêtés.'], '--format': FORMAT }, valeur: ['--format'] },
  'docker logs': { role: 'Affiche les logs du conteneur.', options: { '-f': ['follow', 'Affiche les nouvelles lignes en continu, jusqu\'à Ctrl + C.'], '--tail': "Affiche uniquement les dernières lignes." }, valeur: ['--tail'] },
  'docker exec': { role: "Exécute une commande dans un conteneur en cours d'exécution. Le nom du conteneur est suivi de la commande.", options: { '-i': ['interactive', "Garde l'entrée du programme ouverte : il reçoit ce que tu écris au clavier."],
      '-t': ['tty', "Donne au programme un terminal, appelé TTY sous Linux : le shell affiche alors son prompt."], '-u': ['user', "Définit l'utilisateur qui exécute la commande."] }, valeur: ['-u'], puis: 1 },
  'docker stop': { role: 'Arrête un conteneur.' },
  'docker rm': { role: 'Supprime un conteneur arrêté.', options: { '-f': ['force', "L'arrête d'abord s'il est en cours d'exécution."] } },
  'docker images': { role: 'Liste les images présentes sur la machine.' },
  'docker build': { role: 'Construit une image à partir du Dockerfile du dossier indiqué. `.` désigne le dossier courant.', options: { '-t': ['tag', "Définit le nom et le tag de l'image."] }, valeur: ['-t'] },
  'docker inspect': { role: "Affiche les informations d'un conteneur.", options: { '-f': ['format', FORMAT] }, valeur: ['-f'] },
  'docker volume': { role: 'Gère les volumes.', sous: true },
  'docker volume create': { role: 'Crée un volume.' },
  'docker volume rm': { role: 'Supprime un volume et son contenu.' },
  'docker volume ls': { role: 'Liste les volumes.' },
  'docker volume inspect': { role: "Affiche les informations d'un volume.", options: { '-f': ['format', FORMAT] }, valeur: ['-f'] },
  'docker network': { role: 'Gère les réseaux.', sous: true },
  'docker network create': { role: 'Crée un réseau.' },
  'docker network rm': { role: 'Supprime un réseau.' },
  'docker network ls': { role: 'Liste les réseaux.' },
  'docker compose': { role: 'Gère les conteneurs décrits dans `docker-compose.yml`.', sous: true, options: { '-f': ['file', FICHIER_COMPOSE] }, valeur: ['-f'] },
  'docker compose version': { role: 'Affiche la version de Docker Compose.' },
  'docker compose up': {
    role: "Crée et lance les conteneurs nécessaires. Un nom de service limite l'action à ce service.",
    options: { '-d': ['detach', 'Lance les conteneurs en arrière-plan.'], '--build': "Construit d'abord les images.", '--wait': 'Attend la réussite des healthchecks.' },
  },
  'docker compose build': { role: "Construit les images. Un nom de service limite l'action à ce service." },
  'docker compose down': { role: 'Arrête et supprime les conteneurs et le réseau.', options: { '-v': ['volumes', 'Supprime aussi les volumes.'], '--volumes': 'Supprime aussi les volumes.', '--rmi': ['remove images', 'Supprime aussi les images. `all` les désigne toutes.'] }, valeur: ['--rmi'] },
  'docker compose ps': { role: "Affiche l'état des conteneurs du projet.", options: { '--format': FORMAT }, valeur: ['--format'] },
  'docker compose config': { role: 'Vérifie le fichier et l\'affiche après remplacement des variables.', options: { '--quiet': "N'affiche rien si tout est correct." } },

  // Dans les conteneurs du projet
  nginx: { role: 'Le programme NGINX.', options: { '-t': ['test', 'Vérifie la configuration sans démarrer.'], '-g': ['global', 'Ajoute un réglage à la configuration. `daemon off;` maintient NGINX au premier plan.'] }, valeur: ['-g'] },
  mariadb: { role: 'Client en ligne de commande de MariaDB.', options: { '-u': ['user', 'Le compte à utiliser.'], '-p': ['password', 'Son mot de passe, écrit sans espace après l\'option.'], '-e': ['execute', 'Exécute cette instruction SQL, puis quitte.'] }, valeur: ['-e'] },
  php: { role: 'Exécute du code PHP.', options: { '-r': ['run', 'Le code à exécuter.'] }, valeur: ['-r'] },
  wp: { role: 'Lance WP-CLI, qui administre WordPress.', sous: true },
  'wp user': { role: 'Gère les comptes du site.', sous: true },
  'wp user list': { role: 'Liste les comptes.', options: { '--fields': 'Choisit les colonnes.' } },
  'wp option': { role: 'Gère les réglages du site.', sous: true },
  'wp option update': { role: "Change la valeur d'un réglage." },
  id: { role: "Affiche les numéros d'un utilisateur et de ses groupes." },

  // Fichiers du projet : Dockerfile, scripts entrypoint, Makefile et healthcheck
  COPY: { role: "Copie un fichier dans l'image.", options: { '--chmod': 'Définit les droits du fichier copié. `755` permet à tous de le lire et de l\'exécuter.' } },
  install: { role: 'Copie des fichiers ou crée des dossiers, en définissant leur propriétaire.', options: { '-d': ['directory', 'Crée un dossier.'], '-o': ['owner', 'Définit le propriétaire.'], '-g': ['group', 'Définit le groupe.'] }, valeur: ['-o', '-g'] },
  sha512sum: { role: "Calcule le hash d'un fichier.", options: { '-c': ['check', 'Compare le hash au résultat attendu, et échoue s\'il est différent. Le `-` qui suit désigne le texte reçu par le pipe.'] } },
  'php-fpm8.2': { role: 'Le programme PHP-FPM.', options: { '-F': ['foreground', 'Le maintient au premier plan, pour que le conteneur reste lancé.'] } },
  set: { role: 'Règle le comportement du shell.', options: { '-e': "Arrête le script dès qu'une commande échoue. Son nom complet est `errexit`.", '-u': "Arrête le script si une variable utilisée n'est pas définie. Son nom complet est `nounset`." } },
  '[': { role: 'Teste une condition. `!` inverse le résultat.', options: { '-f': ['file', 'Vrai si le fichier existe.'] }, valeur: ['-f'] },
  ':': { role: "Ne fait rien. Sert ici à vérifier la variable : `:?` arrête le script avec un message si elle est vide ou non définie." },
  chown: { role: "Change le propriétaire et le groupe d'un fichier ou d'un dossier, écrits `propriétaire:groupe`." },
  date: { role: "Affiche la date et l'heure." },
  touch: { role: "Crée un fichier vide s'il n'existe pas." },
  exec: { role: 'Remplace le script par le programme indiqué. `"$@"` désigne les arguments reçus par le script, ici la commande du CMD.' },
  sed: { role: "Traite un texte ligne par ligne. Ici, `s/^NOM=//p` cherche la ligne qui commence par `NOM=`, retire ce début et affiche le reste.", options: { '-n': "N'affiche que les lignes demandées par `p`." }, valeur: ['-n'] },
  envsubst: { role: "Remplace dans un texte les variables d'environnement indiquées par leur valeur." },
  runuser: { role: "Exécute une commande avec un autre utilisateur.", options: { '-u': ['user', "L'utilisateur à employer."], '--': 'Marque la fin des options de `runuser`. La suite est la commande à exécuter.' }, valeur: ['-u'], puis: 0 },
  '/usr/local/bin/wp': { role: 'Lance WP-CLI, qui administre WordPress.', options: { '--path': 'Le dossier du site.' } },
  credential: { role: 'La fonction définie plus haut dans ce script : elle renvoie un mot de passe.' },
  'mariadb-install-db': {
    role: 'Crée les fichiers internes de MariaDB.',
    options: { '--user': "L'utilisateur à qui appartiennent les fichiers.", '--datadir': ['data directory', 'Le dossier des données.'], '--skip-test-db': "Évite la création d'une base d'essai." },
  },
  mariadbd: { role: 'Le serveur MariaDB.', options: { '--user': "L'utilisateur qui exécute le serveur.", '--bootstrap': "Exécute les instructions reçues, puis s'arrête." } },
  'mariadb-admin': { role: 'Administre un serveur MariaDB. `ping` vérifie que le serveur répond.', options: { '--silent': "N'affiche pas d'erreur si le serveur ne répond pas.", '--password': "Le mot de passe, ici celui de root." } },
  'openssl req': {
    role: 'Crée une demande de certificat ou, avec `-x509`, un certificat.',
    options: {
      '-x509': 'Crée directement un certificat auto-signé. X.509 est le nom du format des certificats.', '-noenc': ['no encryption', 'Crée une clé privée sans mot de passe.'],
      '-days': 'La durée de validité, en jours.', '-newkey': ['new key', "Crée une nouvelle clé. `ec` désigne une clé à courbe elliptique."],
      '-pkeyopt': ['public key option', 'Un réglage de la clé, ici la courbe à utiliser.'], '-keyout': ['key output', 'Le fichier où enregistrer la clé.'], '-out': ['output', 'Le fichier où enregistrer le certificat.'],
      '-subj': ['subject', "L'identité du site : pays, organisation et nom."], '-addext': ['add extension', 'Ajoute une information au certificat, ici le nom de domaine couvert.'],
    }, valeur: ['-days', '-newkey', '-pkeyopt', '-keyout', '-out', '-subj', '-addext'],
  },
  'docker compose logs': { role: 'Affiche les logs des conteneurs du projet.', options: { '-f': ['follow', 'Affiche les nouvelles lignes en continu, jusqu\'à Ctrl + C.'] } },
  'wp core': { role: 'Gère les fichiers et l\'installation de WordPress.', sous: true },
  'wp core download': { role: 'Télécharge WordPress.', options: { '--version': 'La version à télécharger.', '--locale': 'La langue du site.' } },
  'wp core is-installed': { role: 'Vérifie si WordPress est déjà installé.' },
  'wp core install': {
    role: 'Crée les tables de WordPress et le compte administrateur.',
    options: {
      '--url': "L'adresse du site.", '--title': 'Son titre.', '--admin_user': "Le nom du compte administrateur.", '--admin_email': 'Son adresse e-mail.',
      '--admin_password': 'Son mot de passe.', '--skip-email': "N'envoie pas d'e-mail de confirmation.",
    },
  },
  'wp config': { role: 'Gère le fichier `wp-config.php`.', sous: true },
  'wp config create': {
    role: 'Crée le fichier `wp-config.php`.',
    options: {
      '--dbhost': ['database host', "L'adresse et le port de la base de données."], '--dbname': ['database name', 'Le nom de la base.'],
      '--dbuser': ['database user', 'Le compte à utiliser.'], '--dbpass': ['database password', 'Son mot de passe.'],
    },
  },
  'wp user get': { role: "Affiche les informations d'un compte, et échoue s'il n'existe pas.", options: { '--field': 'Affiche uniquement cette information.' } },
  'wp user create': { role: 'Crée un compte, avec le nom et l\'adresse e-mail indiqués.', options: { '--role': 'Le rôle du compte. `author` peut écrire et publier ses propres articles.', '--user_pass': ['user password', 'Son mot de passe.'] } },

  // Git et make
  git: { role: "Gère l'historique des versions d'un dossier.", sous: true },
  'git init': { role: 'Crée un dépôt Git dans le dossier courant.' },
  'git status': { role: 'Affiche les fichiers nouveaux ou modifiés.', options: { '--short': 'Affiche une liste courte.', '-uall': ['untracked files: all', 'Affiche chaque nouveau fichier, et non seulement son dossier.'] } },
  'git add': { role: 'Ajoute des fichiers au prochain commit. `.` désigne tout le dossier.' },
  'git commit': { role: 'Enregistre un commit.', options: { '-m': ['message', 'Le message qui le décrit.'] }, valeur: ['-m'] },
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
  [/\s<\s\/(?!dev)/, '<', 'Transmet à la commande le contenu du fichier.'],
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
