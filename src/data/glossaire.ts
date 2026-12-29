export interface Terme {
  terme: string;
  /** Une ou deux phrases, avec des mots déjà expliqués. */
  definition: string;
  /** Endroit où le terme est expliqué pour la première fois. */
  lien: string;
  /** Écritures à reconnaître dans le texte (expressions régulières). Par défaut : `terme`. */
  formes?: string[];
}

export const GLOSSAIRE: Terme[] = [
  // Introduction
  { terme: 'NGINX', definition: "Serveur web et point d'entrée du projet. Il reçoit les requêtes des visiteurs, envoie les fichiers statiques et transmet les autres requêtes à WordPress.", lien: '/introduction/#objectif-du-projet' },
  { terme: 'WordPress', definition: "Programme qui gère le contenu du site et génère ses pages.", lien: '/introduction/#objectif-du-projet' },
  { terme: 'MariaDB', definition: "Programme qui enregistre les articles, les comptes et les paramètres du site.", lien: '/introduction/#objectif-du-projet' },
  { terme: 'Conteneur', definition: "Environnement isolé dans lequel s'exécute un programme, avec ses propres fichiers. Il peut être supprimé et recréé à l'identique.", lien: '/introduction/#conteneurs-et-machine-virtuelle', formes: ['conteneurs?'] },
  { terme: 'Docker', definition: "Outil qui crée et gère des conteneurs.", lien: '/introduction/#conteneurs-et-machine-virtuelle' },
  { terme: 'Machine virtuelle', definition: "Ordinateur complet simulé par un logiciel. Abrégé en VM.", lien: '/introduction/#conteneurs-et-machine-virtuelle', formes: ['machines? virtuelles?'] },
  { terme: 'Soutenance', definition: "Évaluation du projet par un autre étudiant : démonstration, lecture des fichiers et questions.", lien: '/introduction/#ce-qui-est-évalué' },

  // Machine virtuelle
  { terme: "Système d'exploitation", definition: "Logiciel qui gère le matériel d'un ordinateur et permet d'y exécuter des programmes. Windows, macOS et Linux en sont des exemples.", lien: '/machine-virtuelle/#définition', formes: ["systèmes? d'exploitation"] },
  { terme: 'Linux', definition: "Système d'exploitation libre et gratuit, utilisé par la majorité des machines qui hébergent des sites web.", lien: '/machine-virtuelle/#définition' },
  { terme: 'VM', definition: "Abréviation de machine virtuelle : un ordinateur complet simulé par un logiciel.", lien: '/machine-virtuelle/#définition' },
  { terme: 'Hyperviseur', definition: "Logiciel qui crée et exécute des machines virtuelles, comme VirtualBox.", lien: '/machine-virtuelle/#définition', formes: ['hyperviseurs?'] },
  { terme: 'VirtualBox', definition: "Logiciel gratuit qui crée et exécute des machines virtuelles. C'est l'hyperviseur utilisé dans ce guide.", lien: '/introduction/#conteneurs-et-machine-virtuelle' },
  { terme: 'Distribution', definition: "Variante de Linux, avec sa propre sélection de logiciels. Debian et Alpine sont des distributions.", lien: '/machine-virtuelle/#prérequis', formes: ['distributions?'] },
  { terme: 'Debian', definition: "Distribution Linux réputée pour sa stabilité, utilisée dans ce guide pour la machine virtuelle et les conteneurs.", lien: '/machine-virtuelle/#prérequis' },
  { terme: 'Terminal', definition: "Application qui permet de contrôler l'ordinateur à l'aide de commandes écrites.", lien: '/machine-virtuelle/#se-connecter-à-la-machine-virtuelle' },
  { terme: 'Partition', definition: "Partie d'un disque, utilisée comme un disque séparé.", lien: '/machine-virtuelle/#installer-debian', formes: ['partitions?'] },
  { terme: 'Environnement de bureau', definition: "Ensemble de logiciels qui fournit les fenêtres, les menus et les icônes de Linux. GNOME et Xfce en sont des exemples. Le projet n'en a pas besoin.", lien: '/machine-virtuelle/#installer-debian', formes: ['environnements? de bureau'] },
  { terme: 'GRUB', definition: "Programme qui lance Linux à l'allumage de la machine.", lien: '/machine-virtuelle/#installer-debian' },
  { terme: 'SSH', definition: "Protocole qui permet de contrôler une machine à distance, depuis un autre ordinateur. Il relie ton ordinateur à la machine virtuelle.", lien: '/machine-virtuelle/#préparer-laccès-depuis-ton-ordinateur' },
  { terme: 'Redirection de port', definition: "Règle qui transmet les connexions reçues sur un port d'une machine à un port d'une autre.", lien: '/machine-virtuelle/#préparer-laccès-depuis-ton-ordinateur', formes: ['redirections? de ports?'] },
  { terme: 'Prompt', definition: "Texte affiché par le terminal lorsqu'il attend une commande, comme `wil@inception:~$`.", lien: '/machine-virtuelle/#se-connecter-à-la-machine-virtuelle' },
  { terme: 'Snapshot', definition: "Enregistrement de l'état complet d'une machine virtuelle à un moment donné, auquel il est possible de revenir. VirtualBox en français le nomme « instantané ».", lien: '/machine-virtuelle/#préparer-lenvironnement-de-travail', formes: ['snapshots?'] },

  // Linux
  { terme: 'Argument', definition: "Élément sur lequel porte une commande. Dans `ls /home`, l'argument est `/home`.", lien: '/linux/#écrire-une-commande', formes: ['arguments?'] },
  { terme: 'Shell', definition: "Programme qui lit et exécute les commandes saisies dans le terminal. Celui de Debian est `bash`.", lien: '/linux/#écrire-une-commande' },
  { terme: 'Chemin', definition: "Emplacement d'un fichier ou d'un dossier, comme `/home/wil`.", lien: '/linux/#se-repérer-dans-les-dossiers', formes: [] },
  { terme: 'Root', definition: "Administrateur d'une machine Linux. Il a tous les droits.", lien: '/linux/#les-utilisateurs-et-les-droits' },
  { terme: 'sudo', definition: "Commande qui en exécute une autre avec les droits de root.", lien: '/linux/#les-utilisateurs-et-les-droits', formes: [] },
  { terme: 'Paquet', definition: "Logiciel prêt à être installé, distribué par Debian ou par un éditeur.", lien: '/linux/#installer-un-logiciel', formes: ['paquets?'] },
  { terme: 'Dépôt de paquets', definition: "Emplacement sur Internet depuis lequel les paquets sont téléchargés.", lien: '/linux/#installer-un-logiciel', formes: ['dépôts? de paquets'] },
  { terme: 'Processus', definition: "Programme en cours d'exécution.", lien: '/linux/#les-processus' },
  { terme: 'PID', definition: "Numéro qui identifie un processus.", lien: '/linux/#les-processus', formes: ['PID(?! 1)'] },
  { terme: 'Signal', definition: "Message prédéfini envoyé à un processus. SIGTERM lui demande de s'arrêter, SIGKILL l'arrête immédiatement.", lien: '/linux/#les-processus', formes: ['signal', 'signaux', 'SIGTERM', 'SIGKILL'] },
  { terme: 'Premier plan', definition: "Mode d'exécution dans lequel un programme occupe le terminal jusqu'à ce qu'il se termine.", lien: '/linux/#premier-plan-et-arrière-plan', formes: ['au premier plan'] },
  { terme: 'Arrière-plan', definition: "Mode d'exécution dans lequel un programme n'occupe pas le terminal.", lien: '/linux/#premier-plan-et-arrière-plan', formes: ['en arrière-plan'] },
  { terme: 'Daemon', definition: "Programme qui s'exécute en permanence en arrière-plan, souvent dès le démarrage de la machine. Aussi écrit « démon ».", lien: '/linux/#premier-plan-et-arrière-plan', formes: ['daemons?(?! Docker)'] },
  { terme: 'Logs', definition: "Messages enregistrés par un programme pendant son exécution. Ils permettent d'identifier la cause d'une panne.", lien: '/linux/#premier-plan-et-arrière-plan', formes: ['logs?'] },
  { terme: 'Code de sortie', definition: "Nombre renvoyé par une commande lorsqu'elle se termine. 0 indique une réussite.", lien: '/linux/#le-code-de-sortie', formes: ['codes? de sortie'] },
  { terme: 'Variable', definition: "Nom associé à une valeur. `$NOM` donne la valeur.", lien: '/linux/#variables-et-redirections', formes: ["variables?(?! d'environnement)"] },
  { terme: "Variable d'environnement", definition: "Variable transmise à un programme lors de son lancement, pour le configurer.", lien: '/linux/#variables-et-redirections', formes: ["variables? d'environnement"] },
  { terme: 'Pipe', definition: "Symbole `|`, qui transmet le résultat d'une commande à la suivante. Les manuels en français le nomment « tube ».", lien: '/linux/#pipes-et-redirections', formes: ['pipes?'] },
  { terme: 'Sortie standard', definition: "Sortie sur laquelle un programme écrit ses résultats. Par défaut, le terminal. En anglais : stdout.", lien: '/linux/#pipes-et-redirections' },
  { terme: "Sortie d'erreur", definition: "Sortie sur laquelle un programme écrit ses messages d'erreur, séparément de ses résultats. En anglais : stderr.", lien: '/linux/#pipes-et-redirections' },
  { terme: 'Script', definition: "Fichier qui contient des commandes, exécutées dans l'ordre.", lien: '/linux/#lire-un-script', formes: ['scripts?(?! entrypoint)'] },

  { terme: 'Commentaire', definition: "Note destinée au lecteur d'un fichier, ignorée lors de l'exécution. Elle commence souvent par `#`.", lien: '/linux/#lire-un-script', formes: [] },

  // Web
  { terme: 'Client', definition: "Programme qui envoie des requêtes à un serveur, comme un navigateur.", lien: '/web/#client-et-serveur', formes: [] },
  { terme: 'Serveur', definition: "Programme qui attend des requêtes et y répond.", lien: '/web/#client-et-serveur', formes: ['serveurs?'] },
  { terme: 'Requête', definition: "Demande envoyée par un client à un serveur.", lien: '/web/#client-et-serveur', formes: ['requêtes?'] },
  { terme: 'Protocole', definition: "Ensemble de règles qui définissent la communication entre deux programmes.", lien: '/web/#client-et-serveur', formes: ['protocoles?'] },
  { terme: 'Adresse IP', definition: "Adresse qui identifie une machine sur un réseau, comme `172.18.0.2`.", lien: '/web/#identifier-la-machine-ladresse-ip', formes: ['adresses? IP'] },
  { terme: 'Localhost', definition: "Nom de l'adresse `127.0.0.1`, qui désigne toujours la machine locale.", lien: '/web/#identifier-la-machine-ladresse-ip' },
  { terme: 'Port', definition: "Nombre qui identifie un serveur sur une machine. NGINX utilise le port 443.", lien: '/web/#identifier-le-programme-le-port', formes: ['ports?'] },
  { terme: 'Écouter', definition: "Pour un serveur, attendre des requêtes sur un port.", lien: '/web/#identifier-le-programme-le-port', formes: ['écoutent?', 'écouter'] },
  { terme: 'Nom de domaine', definition: "Nom lisible, traduit en adresse IP. Celui du projet est `wil.42.fr`.", lien: '/web/#remplacer-ladresse-ip-le-nom-de-domaine', formes: ['noms? de domaine'] },
  { terme: 'DNS', definition: "Système qui traduit un nom de domaine en adresse IP.", lien: '/web/#remplacer-ladresse-ip-le-nom-de-domaine' },
  { terme: 'HTTP', definition: "Protocole utilisé par un navigateur pour demander une page à un serveur web.", lien: '/web/#demander-une-page-http' },
  { terme: 'En-tête', definition: "Information transmise avec une réponse HTTP, avant le contenu de la page.", lien: '/web/#demander-une-page-http', formes: ['en-têtes?'] },
  { terme: 'Fichier statique', definition: "Fichier présent sur le disque et envoyé sans modification, comme une photo ou une feuille de style.", lien: '/web/#fichiers-statiques-et-pages-dynamiques', formes: ['fichiers? statiques?'] },
  { terme: 'HTML', definition: "Langage qui décrit le contenu d'une page web.", lien: '/web/#fichiers-statiques-et-pages-dynamiques' },
  { terme: 'CSS', definition: "Langage qui décrit l'apparence d'une page web.", lien: '/web/#fichiers-statiques-et-pages-dynamiques' },
  { terme: 'JavaScript', definition: "Langage qui rend une page web interactive.", lien: '/web/#fichiers-statiques-et-pages-dynamiques' },
  { terme: 'Page dynamique', definition: "Page générée par un programme à chaque requête.", lien: '/web/#fichiers-statiques-et-pages-dynamiques', formes: ['pages? dynamiques?'] },
  { terme: 'PHP', definition: "Langage de programmation de WordPress. Un fichier PHP est exécuté sur le serveur pour produire une page HTML.", lien: '/web/#fichiers-statiques-et-pages-dynamiques', formes: ['PHP(?!-FPM)'] },
  { terme: 'Base de données', definition: "Ensemble d'informations organisées en tables, géré par un programme spécialisé comme MariaDB.", lien: '/web/#stocker-les-informations-la-base-de-données', formes: ['bases? de données'] },
  { terme: 'SQL', definition: "Langage utilisé pour interroger et modifier une base de données.", lien: '/web/#stocker-les-informations-la-base-de-données' },
  { terme: 'HTTPS', definition: "HTTP chiffré par TLS. Port 443 par défaut.", lien: '/web/#chiffrer-les-échanges-https' },
  { terme: 'Chiffrer', definition: "Transformer un message pour le rendre illisible sans la clé correspondante.", lien: '/web/#chiffrer-les-échanges-https', formes: ['chiffrer', 'chiffrée?s?', 'chiffrement'] },
  { terme: 'TLS', definition: "Protocole qui chiffre les échanges entre un navigateur et un site. Le sujet n'autorise que les versions 1.2 et 1.3.", lien: '/web/#chiffrer-les-échanges-https' },

  // Conteneurs
  { terme: 'Noyau', definition: "Partie centrale du système d'exploitation. Il contrôle le matériel, répartit la mémoire et lance les processus.", lien: '/virtualisation/#conteneur-et-machine-virtuelle', formes: ['noyaux?'] },
  { terme: 'Namespace', definition: "Mécanisme du noyau qui limite ce qu'un processus voit.", lien: '/virtualisation/#conteneur-et-machine-virtuelle', formes: ['namespaces?'] },
  { terme: 'cgroups', definition: "Mécanisme du noyau qui limite la mémoire et le processeur utilisés par un groupe de processus.", lien: '/virtualisation/#conteneur-et-machine-virtuelle' },
  { terme: 'Hôte', definition: "Machine sur laquelle s'exécute Docker. Dans ce projet, la machine virtuelle.", lien: '/virtualisation/#lhôte', formes: ["hôte(?! d')"] },
  { terme: 'Image', definition: "Modèle en lecture seule à partir duquel sont créés les conteneurs. Elle contient un programme et les fichiers dont il a besoin.", lien: '/virtualisation/#image-et-conteneur', formes: ["images?(?! (?:ISO|d'installation|Debian|«))"] },
  { terme: 'Docker Engine', definition: "Ensemble formé par le daemon Docker et la commande `docker`.", lien: '/virtualisation/#les-composants-de-docker' },
  { terme: 'Daemon Docker', definition: "Programme en arrière-plan qui gère les images et les conteneurs.", lien: '/virtualisation/#les-composants-de-docker' },
  { terme: 'Docker Compose', definition: "Outil qui gère plusieurs conteneurs, décrits dans un seul fichier.", lien: '/virtualisation/#les-composants-de-docker', formes: ['Docker Compose', 'Compose'] },
  { terme: 'Certificat', definition: "Fichier qui contient le nom d'un site, signé par une autorité de certification. Il permet de vérifier l'identité du site.", lien: '/virtualisation/#étape-1-préparer-le-téléchargement', formes: ['certificats?'] },
  { terme: 'Autorité de certification', definition: "Organisme qui signe les certificats, après avoir contrôlé que le demandeur gère bien le site. En anglais, certificate authority, ou CA.", lien: '/virtualisation/#étape-1-préparer-le-téléchargement', formes: ['autorités? de certification'] },
  { terme: 'Signature', definition: "Donnée ajoutée à un fichier, qui permet de vérifier son auteur et de détecter toute modification.", lien: '/virtualisation/#étape-2-enregistrer-la-clé-de-docker', formes: ['signatures?'] },
  { terme: 'Clé publique', definition: "Clé que tout le monde peut télécharger. Elle vérifie une signature, mais ne permet pas d'en créer une.", lien: '/virtualisation/#étape-2-enregistrer-la-clé-de-docker', formes: ['clés? publiques?'] },
  { terme: 'Socket Unix', definition: "Fichier spécial qui permet à deux programmes d'une même machine de communiquer sans réseau.", lien: '/virtualisation/#installer-docker', formes: ['sockets? Unix'] },

  // Premiers pas
  { terme: 'Docker Hub', definition: "Bibliothèque publique d'images. Pour ce projet, seules les images d'Alpine et de Debian peuvent en être téléchargées.", lien: '/premiers-pas/#lancer-un-conteneur' },
  { terme: 'Tag', definition: "Partie du nom d'une image qui désigne sa version, comme `12-slim` dans `debian:12-slim`.", lien: '/premiers-pas/#lancer-un-conteneur', formes: ['tags?'] },

  // Dockerfile
  { terme: 'Dockerfile', definition: "Fichier texte qui contient les instructions de construction d'une image.", lien: '/docker/#écrire-un-dockerfile', formes: ['Dockerfiles?'] },
  { terme: 'Alpine', definition: "Distribution Linux très légère. C'est, avec Debian, l'une des deux bases autorisées par le sujet.", lien: '/docker/#écrire-un-dockerfile' },
  { terme: 'Couche', definition: "Modifications apportées par une instruction du Dockerfile. Une image est une pile de couches.", lien: '/docker/#les-couches-et-le-cache', formes: ['couches?'] },
  { terme: 'Cache', definition: "Ensemble des couches déjà construites, réutilisées par Docker lorsque les instructions n'ont pas changé.", lien: '/docker/#les-couches-et-le-cache', formes: ['le cache'] },
  { terme: 'Contexte', definition: "Dossier transmis à Docker pour la construction d'une image. `COPY` ne peut pas accéder aux fichiers situés en dehors.", lien: '/docker/#les-couches-et-le-cache', formes: ['contexte'] },
  { terme: 'PID 1', definition: "Programme principal d'un conteneur. Il reçoit les signaux, et le conteneur s'arrête lorsqu'il se termine.", lien: '/docker/#le-programme-principal-ou-pid-1' },
  { terme: 'Zombie', definition: "Processus terminé dont le code de sortie n'a pas encore été lu.", lien: '/docker/#le-programme-principal-ou-pid-1', formes: ['zombies?'] },
  { terme: 'Script entrypoint', definition: "Script exécuté à chaque démarrage d'un conteneur, qui prépare son environnement avant de lancer le programme principal.", lien: '/docker/#le-script-entrypoint', formes: ['scripts? entrypoint'] },
  { terme: 'exec', definition: "Commande du shell qui remplace le processus en cours par un autre programme, sans changer son PID.", lien: '/docker/#le-script-entrypoint', formes: [] },

  // Compose
  { terme: 'YAML', definition: "Format de fichier de configuration, dans lequel l'indentation définit la structure.", lien: '/docker-compose/#lire-et-écrire-du-yaml' },
  { terme: 'Service', definition: "Description d'un conteneur dans un fichier Compose. Son nom permet aux autres conteneurs de le joindre.", lien: '/docker-compose/#écrire-un-fichier-compose', formes: ['services?'] },
  { terme: 'Restart policy', definition: "Paramètre qui définit dans quels cas Docker relance un conteneur arrêté.", lien: '/docker-compose/#redémarrage-automatique', formes: ['restart polic(?:y|ies)'] },
  { terme: 'Healthcheck', definition: "Commande exécutée régulièrement par Docker pour vérifier qu'un programme fonctionne.", lien: '/docker-compose/#ordre-de-démarrage', formes: ['healthchecks?'] },

  // Données, réseau, secrets
  { terme: 'Volume', definition: "Espace de stockage indépendant des conteneurs, conservé lorsqu'ils sont supprimés.", lien: '/volumes/#rôle-dun-volume', formes: ['volumes?(?! nommés?)'] },
  { terme: 'Volume nommé', definition: "Volume créé et géré par Docker, désigné par un nom.", lien: '/volumes/#volume-nommé-et-bind-mount', formes: ['volumes? nommés?'] },
  { terme: 'Bind mount', definition: "Dossier de la machine monté directement dans un conteneur, désigné par son chemin. Interdit par le sujet pour les deux stockages.", lien: '/volumes/#volume-nommé-et-bind-mount', formes: ['bind mounts?'] },
  { terme: 'UID', definition: "Numéro qui identifie un utilisateur. Linux l'enregistre comme propriétaire de chaque fichier.", lien: '/volumes/#propriétaire-des-fichiers' },
  { terme: 'Réseau Docker', definition: "Réseau privé, interne à la machine, qui relie des conteneurs.", lien: '/reseaux/#rôle-dun-réseau-docker', formes: ['réseaux? Docker'] },
  { terme: 'Publier un port', definition: "Rediriger un port de la machine vers un port d'un conteneur, pour le rendre accessible de l'extérieur.", lien: '/reseaux/#publier-un-port', formes: ['ports? publiés?', 'publier (?:un|de) port'] },
  { terme: 'Bridge', definition: "Type de réseau Docker par défaut : un réseau privé, limité à une seule machine.", lien: '/reseaux/#ce-que-demande-le-projet', formes: [] },
  { terme: 'Secret', definition: "Information confidentielle, comme un mot de passe, transmise à un conteneur sous forme de fichier dans `/run/secrets/`.", lien: '/secrets/#variable-ou-secret', formes: ['secrets?'] },
  { terme: 'Git', definition: "Outil qui conserve l'historique des versions d'un dossier. Il est utilisé pour rendre le projet.", lien: '/secrets/#les-bases-de-git' },
  { terme: 'Commit', definition: "Version des fichiers enregistrée par Git, accompagnée d'un message.", lien: '/secrets/#les-bases-de-git', formes: ['commits?'] },
  { terme: 'Dépôt Git', definition: "Dossier suivi par Git, avec tout son historique.", lien: '/secrets/#les-bases-de-git', formes: ['dépôts?(?: Git)?(?! de paquets)'] },

  // Services
  { terme: 'PHP-FPM', definition: "Programme qui exécute les fichiers PHP de WordPress. Il reçoit les requêtes de NGINX sur le port 9000.", lien: '/wordpress/#rôle-de-php-fpm' },
  { terme: 'FastCGI', definition: "Protocole par lequel un serveur web transmet une requête à un programme chargé de générer la page.", lien: '/wordpress/#rôle-de-php-fpm' },
  { terme: 'Hash', definition: "Suite de caractères calculée à partir d'un fichier. Si le fichier change, le hash change.", lien: '/wordpress/#étape-1-le-dockerfile', formes: ['hash'] },
  { terme: 'WP-CLI', definition: "Outil officiel d'administration de WordPress en ligne de commande.", lien: '/wordpress/#étape-1-le-dockerfile' },
  { terme: 'Fonction', definition: "Suite de commandes associée à un nom, réutilisable dans un script.", lien: '/wordpress/#étape-3-le-script-entrypoint', formes: [] },
  { terme: 'Idempotent', definition: "Se dit d'un script qui peut être exécuté plusieurs fois sans modifier le résultat obtenu.", lien: '/wordpress/#étape-3-le-script-entrypoint' },
  { terme: 'Tunnel SSH', definition: "Connexion SSH qui transporte les échanges d'un autre programme. Firefox l'utilise pour accéder au site de la machine virtuelle.", lien: '/domaine/#ouvrir-le-site-depuis-ton-ordinateur', formes: ['tunnels? SSH'] },
  { terme: 'Reverse proxy', definition: "Serveur qui reçoit les requêtes à la place d'autres programmes et les leur transmet.", lien: '/nginx/#objectif', formes: ['reverse proxy'] },
  { terme: 'Clé privée', definition: "Fichier confidentiel qui permet à un serveur de prouver que son certificat lui appartient.", lien: '/nginx/#le-certificat', formes: ['clés? privées?'] },
  { terme: 'Auto-signé', definition: "Se dit d'un certificat signé par son propre créateur. Les échanges sont chiffrés, mais aucune autorité ne garantit l'identité du site.", lien: '/nginx/#le-certificat', formes: ['auto-signés?'] },
  { terme: 'Handshake TLS', definition: "Premiers échanges d'une connexion chiffrée, qui permettent d'établir une clé commune.", lien: '/nginx/#les-versions-de-tls' },
  { terme: 'Directive', definition: "Paramètre de configuration de NGINX, terminé par un point-virgule.", lien: '/nginx/#étape-2-la-configuration', formes: ['directives?'] },

  // Terminer
  { terme: 'Makefile', definition: "Fichier qui regroupe des commandes sous un nom, exécutées avec `make`.", lien: '/makefile/#rôle-du-makefile' },
  { terme: 'Markdown', definition: "Format de texte mis en forme à l'aide de symboles : titres, listes, italique.", lien: '/documentation/' },
];
