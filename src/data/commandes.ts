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
  pwd: { role: 'Affiche le dossier où tu te trouves.' },
  ls: { role: "Liste le contenu d'un dossier.", options: { '-l': 'Avec les détails : droits, propriétaire, taille, date.', '-a': 'Avec les fichiers cachés.' } },
  cd: { role: 'Te déplace dans un dossier.' },
  mkdir: { role: 'Crée un dossier.', options: { '-p': "Crée aussi les dossiers intermédiaires, et ne dit rien si tout existe déjà." } },
  cat: { role: "Affiche le contenu d'un fichier." },
  nano: { role: 'Ouvre un fichier dans un éditeur de texte. Ctrl + O enregistre, Ctrl + X quitte.' },
  cp: { role: 'Copie un fichier.' },
  mv: { role: 'Déplace ou renomme un fichier.' },
  rm: { role: 'Supprime définitivement.', options: { '-r': 'Supprime un dossier et tout son contenu.', '-rf': 'Supprime un dossier et tout son contenu, sans demander confirmation.' } },
  sudo: { role: "Lance la commande qui suit avec les droits d'administrateur.", puis: 0 },
  chmod: { role: "Change les droits d'un fichier.", options: {} },
  usermod: { role: 'Modifie un compte utilisateur.', options: { '-aG': 'Ajoute le compte à un groupe, sans le retirer des autres.' } },
  sleep: { role: 'Attend le nombre de secondes indiqué.' },
  ps: { role: 'Liste des processus.', options: { '-o': 'Choisit les colonnes à afficher.' }, valeur: ['-o'] },
  kill: { role: 'Envoie un signal à un processus : par défaut, SIGTERM.', options: { '-9': 'Envoie SIGKILL à la place.' } },
  grep: {
    role: 'Ne garde que les lignes qui contiennent un texte. `^` désigne le début de la ligne.',
    options: { '-c': 'Compte les lignes au lieu de les afficher.', '-F': 'Cherche le texte exact.', '-f': 'Lit le texte à chercher dans un fichier.' }, valeur: ['-f'],
  },
  tee: { role: "Écrit ce qu'il reçoit dans un fichier.", options: { '-a': 'Ajoute à la fin, sans effacer ce qui existe.' } },
  file: { role: 'Dit de quelle sorte est un fichier.' },
  ss: { role: 'Liste les programmes qui écoutent sur un port.', options: { '-tlnp': 'Seulement les ports en écoute, avec le nom du programme.' } },
  getent: { role: "Interroge les annuaires de Linux. Avec `hosts`, donne l'adresse IP d'un nom." },
  hostname: { role: 'Affiche le nom de la machine.', options: { '-I': 'Affiche ses adresses IP.' } },
  './bonjour.sh': { role: 'Lance le script `bonjour.sh` du dossier où tu te trouves.' },
  exit: { role: 'Quitte le shell.' },
  bash: { role: 'Ouvre un shell.' },
  sh: { role: 'Lance un shell.', options: { '-c': 'Lui donne directement les commandes à exécuter.' }, script: ['-c'] },

  // Paquets
  'apt-get': { role: 'Installe des paquets Debian.', sous: true },
  'apt-get update': { role: 'Rafraîchit la liste des paquets disponibles.' },
  'apt-get install': { role: 'Installe des paquets.', options: { '-y': 'Répond oui à toutes les questions.' } },
  install: { role: 'Ici, crée un dossier avec des droits précis.', options: { '-m': 'Les droits à donner.', '-d': 'Crée un dossier.' }, valeur: ['-m'] },
  '.': { role: "Lit un fichier de variables pour pouvoir les utiliser." },
  dpkg: { role: 'Outil de base des paquets Debian.', options: { '--print-architecture': 'Affiche le type de processeur : `amd64` ou `arm64`.' } },

  // Web
  curl: {
    role: "Envoie une requête et affiche la réponse, sans navigateur.",
    options: {
      '-I': 'Ne montre que le code et les en-têtes.', '-s': 'Sans afficher la progression.', '-k': 'Accepte un certificat auto-signé.',
      '-kI': 'Accepte un certificat auto-signé, et ne montre que le code et les en-têtes.',
      '-fsSL': "Sans affichage inutile, en suivant les redirections, et en s'arrêtant en cas d'erreur.", '-o': 'Enregistre la réponse dans un fichier.',
    }, valeur: ['-o'],
  },
  python3: { role: 'Lance un programme Python.', options: { '-m': 'Utilise un outil fourni avec Python : ici, un petit serveur web.' }, valeur: ['-m'] },
  openssl: { role: 'Boîte à outils pour le chiffrement.', sous: true },
  'openssl rand': { role: 'Tire des caractères au hasard.', options: { '-hex': "Uniquement des chiffres et des lettres de `a` à `f`. Le nombre donne la longueur, comptée par paires." }, valeur: ['-hex'] },
  'openssl s_client': {
    role: 'Ouvre une connexion TLS et décrit ce qui se passe.',
    options: {
      '-connect': "L'adresse et le port à joindre.", '-tls1_1': "N'essaie que TLS 1.1.", '-tls1_2': "N'essaie que TLS 1.2.", '-tls1_3': "N'essaie que TLS 1.3.",
      '-cipher': "Choisit les méthodes de chiffrement. `SECLEVEL=0` autorise les anciennes, pour ce test.",
    }, valeur: ['-connect', '-cipher'],
  },
  'openssl x509': {
    role: 'Lit un certificat.',
    options: { '-noout': "N'affiche pas le certificat lui-même.", '-subject': 'Affiche à qui il appartient.', '-dates': 'Affiche ses dates de validité.', '-ext': 'Affiche une information précise, ici les noms de domaine couverts.' }, valeur: ['-ext'],
  },

  // Docker
  docker: { role: 'Donne un ordre à Docker.', sous: true },
  'docker run': {
    role: 'Crée un conteneur à partir d\'une image, et le lance.',
    options: {
      '--rm': "Supprime le conteneur dès qu'il s'arrête.", '-it': 'Permet de discuter avec le programme lancé, au clavier.', '-d': 'Lance en arrière-plan et rend la main.',
      '--name': 'Donne un nom au conteneur.', '-p': 'Publie un port : à gauche celui de la machine, à droite celui du conteneur.',
      '-v': 'Branche un volume : à gauche son nom, à droite le dossier du conteneur.', '--network': 'Branche le conteneur sur ce réseau.',
      '-e': "Donne une variable d'environnement au conteneur.", '--entrypoint': "Remplace le script d'entrée par ce programme.",
    }, valeur: ['--name', '-p', '-v', '--network', '-e', '--entrypoint'], puis: 1,
  },
  'docker ps': { role: 'Liste les conteneurs en marche.', options: { '-a': 'Montre aussi ceux qui sont arrêtés.', '--format': FORMAT }, valeur: ['--format'] },
  'docker logs': { role: 'Affiche ce que le conteneur a écrit.', options: { '-f': 'Continue à afficher les nouvelles lignes, jusqu\'à Ctrl + C.', '--tail': "N'affiche que les dernières lignes." }, valeur: ['--tail'] },
  'docker exec': { role: 'Lance une commande dans un conteneur déjà en marche.', options: { '-it': 'Permet de discuter avec le programme lancé, au clavier.', '-u': "Choisit l'utilisateur qui lance la commande." }, valeur: ['-u'], puis: 1 },
  'docker stop': { role: 'Arrête un conteneur.' },
  'docker rm': { role: 'Supprime un conteneur arrêté.', options: { '-f': "L'arrête d'abord s'il est en marche." } },
  'docker images': { role: 'Liste les images présentes sur la machine.' },
  'docker build': { role: 'Fabrique une image à partir du Dockerfile du dossier indiqué. `.` veut dire « ici ».', options: { '-t': "Donne un nom et un tag à l'image." }, valeur: ['-t'] },
  'docker inspect': { role: "Donne toutes les informations sur un conteneur.", options: { '-f': FORMAT }, valeur: ['-f'] },
  'docker volume': { role: 'Agit sur les volumes.', sous: true },
  'docker volume create': { role: 'Crée un volume.' },
  'docker volume rm': { role: 'Supprime un volume et son contenu.' },
  'docker volume ls': { role: 'Liste les volumes.' },
  'docker volume inspect': { role: "Donne toutes les informations sur un volume.", options: { '-f': FORMAT }, valeur: ['-f'] },
  'docker network': { role: 'Agit sur les réseaux.', sous: true },
  'docker network create': { role: 'Crée un réseau.' },
  'docker network rm': { role: 'Supprime un réseau.' },
  'docker network ls': { role: 'Liste les réseaux.' },
  'docker compose': { role: 'Agit sur tous les conteneurs décrits dans `docker-compose.yml`.', sous: true, options: { '-f': FICHIER_COMPOSE }, valeur: ['-f'] },
  'docker compose version': { role: 'Affiche la version de Docker Compose.' },
  'docker compose up': {
    role: "Crée et lance ce qui manque. Un nom de service limite l'action à celui-ci.",
    options: { '-d': 'En arrière-plan.', '--build': "Fabrique d'abord les images.", '--wait': 'Attend que les tests de santé réussissent.' },
  },
  'docker compose build': { role: "Fabrique les images. Un nom de service limite l'action à celui-ci." },
  'docker compose down': { role: 'Arrête et supprime les conteneurs et le réseau.', options: { '-v': 'Supprime aussi les volumes.' } },
  'docker compose ps': { role: "Montre l'état des conteneurs du projet.", options: { '--format': FORMAT }, valeur: ['--format'] },
  'docker compose config': { role: 'Relit le fichier, remplace les variables et signale les erreurs.', options: { '--quiet': "N'affiche rien si tout est correct." } },

  // Dans les conteneurs du projet
  nginx: { role: 'Le programme NGINX.', options: { '-t': 'Vérifie les réglages sans démarrer.' } },
  mariadb: { role: 'Client en ligne de commande de MariaDB.', options: { '-u': 'Le compte à utiliser.', '-p': 'Son mot de passe, collé juste après.', '-e': 'Exécute cet ordre SQL, puis quitte.' }, valeur: ['-e'] },
  php: { role: 'Exécute du PHP.', options: { '-r': 'Le code à exécuter, directement.' }, valeur: ['-r'] },
  wp: { role: 'WP-CLI, qui pilote WordPress.', sous: true },
  'wp user': { role: 'Agit sur les comptes du site.', sous: true },
  'wp user list': { role: 'Liste les comptes.', options: { '--fields': 'Choisit les colonnes.' } },
  'wp option': { role: 'Agit sur les réglages du site.', sous: true },
  'wp option update': { role: "Change la valeur d'un réglage." },
  id: { role: "Affiche les numéros d'un utilisateur et de ses groupes." },

  // Git et make
  git: { role: "Garde l'historique d'un dossier.", sous: true },
  'git init': { role: 'Transforme le dossier où tu te trouves en dépôt Git.' },
  'git status': { role: 'Montre les fichiers nouveaux ou modifiés.', options: { '--short': 'Sous forme de liste courte.', '-uall': 'Montre chaque nouveau fichier, et pas seulement son dossier.' } },
  'git add': { role: 'Prépare des fichiers pour le prochain commit. `.` désigne tout le dossier.' },
  'git commit': { role: 'Enregistre un commit.', options: { '-m': 'Le message qui le décrit.' }, valeur: ['-m'] },
  'git push': { role: 'Envoie les commits au serveur.' },
  'git clone': { role: "Télécharge une copie complète d'un dépôt." },
  'git config': { role: 'Règle Git.', options: { '--global': 'Pour tous tes projets, pas seulement celui-ci.' } },
  make: { role: 'Exécute une règle du Makefile. Sans nom, la première.' },
};

/** Symboles du shell : [reconnaissance, affichage, explication]. */
export const SYMBOLES: [RegExp, string, string][] = [
  [/\s&&\s/, '&&', 'Lance la suite seulement si ce qui précède a réussi.'],
  [/\s\|\s/, '|', "Envoie ce qu'affiche la commande de gauche à celle de droite."],
  [/\s>>\s/, '>>', 'Ajoute le résultat à la fin du fichier.'],
  [/\s>\s(?!\/dev\/null)/, '>', 'Écrit le résultat dans le fichier, en remplaçant son contenu.'],
  [/<<\w/, '<<', "Envoie à la commande toutes les lignes qui suivent, jusqu'au mot indiqué."],
  [/\s<\s\/dev\/null/, '< /dev/null', "Ne donne rien à lire à la commande, pour qu'elle n'attende pas que tu écrives."],
  [/2>&1/, '2>&1', "Mélange la sortie d'erreur aux résultats."],
  [/2>\/dev\/null/, '2>/dev/null', 'Jette les messages d\'erreur.'],
  [/> \/dev\/null(?! <)/, '> /dev/null', "N'affiche pas le résultat."],
  [/\$\(/, '$(…)', 'Exécute la commande entre parenthèses et la remplace par son résultat.'],
  [/\s&\s*$/m, '&', 'Lance la commande sans bloquer le terminal.'],
  [/\$\?/, '$?', 'Le code de sortie de la commande précédente.'],
  [/\/\*(\s|$)/, '*', "Tous les fichiers du dossier."],
  [/\{\w+,/, '{a,b}', 'Répète le mot une fois pour chaque élément entre accolades.'],
  [/\$USER\b/, '$USER', "Ton nom d'utilisateur."],
];
