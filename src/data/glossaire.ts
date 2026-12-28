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
  { terme: 'NGINX', definition: "Serveur web placé à l'entrée du projet. Il reçoit tous les visiteurs, donne lui-même les fichiers tout prêts et fait suivre le reste à WordPress.", lien: '/introduction/#ce-que-tu-vas-construire' },
  { terme: 'WordPress', definition: 'Programme qui fabrique les pages du site et permet d\'écrire des articles depuis un navigateur.', lien: '/introduction/#ce-que-tu-vas-construire' },
  { terme: 'MariaDB', definition: 'Programme qui range les articles, les comptes et les réglages du site, et les retrouve très vite.', lien: '/introduction/#ce-que-tu-vas-construire' },
  { terme: 'Conteneur', definition: "Programme qui tourne isolé du reste, avec ses propres fichiers. On peut le supprimer et le recréer à l'identique.", lien: '/introduction/#des-boîtes-dans-un-ordinateur-simulé', formes: ['conteneurs?'] },
  { terme: 'Docker', definition: "Outil qui fabrique des conteneurs et les fait tourner.", lien: '/introduction/#des-boîtes-dans-un-ordinateur-simulé' },
  { terme: 'Machine virtuelle', definition: "Ordinateur complet, simulé par un logiciel à l'intérieur du tien. On abrège en VM.", lien: '/introduction/#des-boîtes-dans-un-ordinateur-simulé', formes: ['machines? virtuelles?'] },
  { terme: 'Soutenance', definition: "Moment où un autre étudiant évalue ton projet et te pose des questions.", lien: '/introduction/#ce-qui-est-vraiment-évalué' },

  // Machine virtuelle
  { terme: "Système d'exploitation", definition: "Logiciel qui fait marcher un ordinateur et tous ses programmes. Windows, macOS et Linux en sont.", lien: '/machine-virtuelle/#un-ordinateur-dans-ton-ordinateur', formes: ["systèmes? d'exploitation"] },
  { terme: 'Linux', definition: "Système d'exploitation libre et gratuit, utilisé par la plupart des machines qui font tourner des sites web.", lien: '/machine-virtuelle/#un-ordinateur-dans-ton-ordinateur' },
  { terme: 'VM', definition: 'Abréviation de machine virtuelle : un ordinateur complet, simulé par un logiciel.', lien: '/machine-virtuelle/#un-ordinateur-dans-ton-ordinateur' },
  { terme: 'Hyperviseur', definition: 'Logiciel qui crée et fait tourner des machines virtuelles, comme VirtualBox ou UTM.', lien: '/machine-virtuelle/#un-ordinateur-dans-ton-ordinateur', formes: ['hyperviseurs?'] },
  { terme: 'Distribution', definition: 'Variante de Linux, livrée avec son propre choix de logiciels. Debian et Alpine en sont deux.', lien: '/machine-virtuelle/#ce-quil-te-faut', formes: ['distributions?'] },
  { terme: 'Debian', definition: "Distribution Linux réputée pour sa stabilité. C'est celle de la machine virtuelle et des conteneurs de ce guide.", lien: '/machine-virtuelle/#ce-quil-te-faut' },
  { terme: 'Terminal', definition: "Fenêtre où l'on donne des ordres à l'ordinateur en les écrivant.", lien: '/machine-virtuelle/#ouvrir-le-terminal' },
  { terme: 'Instantané', definition: "Photo d'une machine virtuelle à un moment donné, pour pouvoir y revenir. En anglais : snapshot.", lien: '/machine-virtuelle/#séviter-du-travail', formes: ['snapshots?'] },

  // Linux
  { terme: 'Argument', definition: "Ce sur quoi une commande travaille. Dans `ls /home`, l'argument est `/home`.", lien: '/linux/#écrire-une-commande', formes: ['arguments?'] },
  { terme: 'Shell', definition: "Programme qui lit ce que tu tapes dans le terminal et l'exécute. Celui de Debian s'appelle `bash`.", lien: '/linux/#écrire-une-commande' },
  { terme: 'Chemin', definition: "Adresse d'un fichier ou d'un dossier, comme `/home/wil`.", lien: '/linux/#se-repérer-dans-les-dossiers', formes: [] },
  { terme: 'Root', definition: "Administrateur d'une machine Linux. Il a tous les droits.", lien: '/linux/#les-utilisateurs-et-les-droits' },
  { terme: 'sudo', definition: "Commande qui en lance une autre avec les droits de root.", lien: '/linux/#les-utilisateurs-et-les-droits', formes: [] },
  { terme: 'Paquet', definition: "Logiciel prêt à installer, distribué par Debian ou par un éditeur.", lien: '/linux/#installer-un-logiciel', formes: ['paquets?'] },
  { terme: 'Dépôt de paquets', definition: "Endroit, sur Internet, où sont rangés des paquets à télécharger.", lien: '/linux/#installer-un-logiciel', formes: ['dépôts? de paquets'] },
  { terme: 'Processus', definition: 'Programme en train de tourner.', lien: '/linux/#les-programmes-qui-tournent' },
  { terme: 'PID', definition: "Numéro qui identifie un processus.", lien: '/linux/#les-programmes-qui-tournent', formes: ['PID(?! 1)'] },
  { terme: 'Signal', definition: "Message très court envoyé à un processus. SIGTERM lui demande de s'arrêter, SIGKILL l'arrête de force.", lien: '/linux/#les-programmes-qui-tournent', formes: ['signal', 'signaux', 'SIGTERM', 'SIGKILL'] },
  { terme: 'Premier plan', definition: "Un programme au premier plan occupe le terminal jusqu'à ce qu'il se termine.", lien: '/linux/#au-premier-plan-ou-en-arrière-plan', formes: ['au premier plan'] },
  { terme: 'Arrière-plan', definition: "Un programme en arrière-plan travaille sans occuper de terminal.", lien: '/linux/#au-premier-plan-ou-en-arrière-plan', formes: ['en arrière-plan'] },
  { terme: 'Démon', definition: "Programme qui tourne en arrière-plan, sans terminal, souvent dès le démarrage de la machine.", lien: '/linux/#au-premier-plan-ou-en-arrière-plan', formes: ['démons?(?! Docker)'] },
  { terme: 'Logs', definition: "Journal où un programme écrit ce qu'il fait. C'est là qu'on cherche la cause d'une panne.", lien: '/linux/#au-premier-plan-ou-en-arrière-plan', formes: ['logs?'] },
  { terme: 'Code de sortie', definition: "Nombre rendu par une commande qui se termine. 0 veut dire que tout s'est bien passé.", lien: '/linux/#le-code-de-sortie', formes: ['codes? de sortie'] },
  { terme: 'Variable', definition: "Nom auquel on associe une valeur. On écrit `$NOM` pour obtenir la valeur.", lien: '/linux/#les-variables', formes: ["variables?(?! d'environnement)"] },
  { terme: "Variable d'environnement", definition: "Variable transmise à un programme quand on le lance. Elle sert à le régler.", lien: '/linux/#les-variables', formes: ["variables? d'environnement"] },
  { terme: 'Tube', definition: "Symbole `|` : envoie ce qu'affiche une commande à la commande suivante.", lien: '/linux/#relier-deux-commandes', formes: ['tubes?'] },
  { terme: 'Sortie standard', definition: "Là où un programme écrit ses résultats. D'habitude, le terminal.", lien: '/linux/#relier-deux-commandes' },
  { terme: "Sortie d'erreur", definition: "Là où un programme écrit ses problèmes, séparément de ses résultats.", lien: '/linux/#relier-deux-commandes' },
  { terme: 'Script', definition: 'Fichier qui contient des commandes, exécutées de haut en bas.', lien: '/linux/#lire-un-petit-script', formes: ["scripts?(?! d'entrée)"] },

  // Web
  { terme: 'Client', definition: "Programme qui demande quelque chose à un serveur. Un navigateur est un client.", lien: '/web/#un-client-et-un-serveur', formes: [] },
  { terme: 'Serveur', definition: "Programme qui attend des demandes et y répond.", lien: '/web/#un-client-et-un-serveur', formes: ['serveurs?'] },
  { terme: 'Requête', definition: "Demande envoyée par un client à un serveur.", lien: '/web/#un-client-et-un-serveur', formes: ['requêtes?'] },
  { terme: 'Protocole', definition: "Ensemble de règles que deux programmes suivent pour se comprendre.", lien: '/web/#un-client-et-un-serveur', formes: ['protocoles?'] },
  { terme: 'Adresse IP', definition: "Numéro qui permet de joindre une machine sur un réseau, comme `172.18.0.2`.", lien: '/web/#trouver-la-bonne-machine-ladresse-ip', formes: ['adresses? IP'] },
  { terme: 'Localhost', definition: "Nom de l'adresse `127.0.0.1`, qui veut toujours dire « moi-même ».", lien: '/web/#trouver-la-bonne-machine-ladresse-ip' },
  { terme: 'Port', definition: "Numéro qui désigne un programme précis sur une machine. NGINX attend sur le port 443.", lien: '/web/#trouver-le-bon-programme-le-port', formes: ['ports?'] },
  { terme: 'Écouter', definition: "Pour un serveur, attendre des demandes sur un port.", lien: '/web/#trouver-le-bon-programme-le-port', formes: ['écoutent?', 'écouter'] },
  { terme: 'Nom de domaine', definition: "Nom facile à retenir, traduit en adresse IP. Celui du projet est `wil.42.fr`.", lien: '/web/#trouver-ladresse-le-nom-de-domaine', formes: ['noms? de domaine'] },
  { terme: 'DNS', definition: "Annuaire qui traduit un nom de domaine en adresse IP.", lien: '/web/#trouver-ladresse-le-nom-de-domaine' },
  { terme: 'HTTP', definition: "Protocole du web : la façon dont un navigateur demande une page à un serveur.", lien: '/web/#demander-une-page-http' },
  { terme: 'En-tête', definition: "Ligne d'information envoyée avec une réponse HTTP, avant la page elle-même.", lien: '/web/#demander-une-page-http', formes: ['en-têtes?'] },
  { terme: 'Fichier statique', definition: "Fichier qui existe déjà sur le disque et qu'on envoie tel quel : une photo, une feuille de style.", lien: '/web/#des-pages-toutes-prêtes-ou-fabriquées-à-la-demande', formes: ['fichiers? statiques?'] },
  { terme: 'HTML', definition: "Langage qui décrit le contenu d'une page web.", lien: '/web/#des-pages-toutes-prêtes-ou-fabriquées-à-la-demande' },
  { terme: 'CSS', definition: "Langage qui décrit l'apparence d'une page web.", lien: '/web/#des-pages-toutes-prêtes-ou-fabriquées-à-la-demande' },
  { terme: 'JavaScript', definition: "Langage qui rend une page web interactive.", lien: '/web/#des-pages-toutes-prêtes-ou-fabriquées-à-la-demande' },
  { terme: 'Page dynamique', definition: "Page fabriquée par un programme au moment où quelqu'un la demande.", lien: '/web/#des-pages-toutes-prêtes-ou-fabriquées-à-la-demande', formes: ['pages? dynamiques?'] },
  { terme: 'PHP', definition: "Langage dans lequel WordPress est écrit. Un fichier PHP doit être exécuté pour donner une page.", lien: '/web/#des-pages-toutes-prêtes-ou-fabriquées-à-la-demande', formes: ['PHP(?!-FPM)'] },
  { terme: 'Base de données', definition: "Programme qui range des informations dans des tableaux et les retrouve très vite.", lien: '/web/#ranger-les-informations-la-base-de-données', formes: ['bases? de données'] },
  { terme: 'SQL', definition: "Langage dans lequel on parle à une base de données.", lien: '/web/#ranger-les-informations-la-base-de-données' },
  { terme: 'HTTPS', definition: "HTTP protégé par TLS. Port 443.", lien: '/web/#se-protéger-des-curieux-https' },
  { terme: 'Chiffrer', definition: "Transformer un message pour le rendre illisible sans la bonne clé.", lien: '/web/#se-protéger-des-curieux-https', formes: ['chiffrer', 'chiffrée?s?', 'chiffrement'] },
  { terme: 'TLS', definition: "Protocole qui chiffre les échanges entre un visiteur et un site. Le projet n'accepte que les versions 1.2 et 1.3.", lien: '/web/#se-protéger-des-curieux-https' },

  // Conteneurs
  { terme: 'Noyau', definition: "Cœur du système d'exploitation. Il parle au matériel, partage la mémoire et lance les processus.", lien: '/virtualisation/#conteneur-et-machine-virtuelle', formes: ['noyaux?'] },
  { terme: 'Namespace', definition: "Mécanisme du noyau qui limite ce qu'un processus voit.", lien: '/virtualisation/#conteneur-et-machine-virtuelle', formes: ['namespaces?'] },
  { terme: 'cgroups', definition: "Mécanisme du noyau qui permet de limiter la mémoire et le processeur d'un groupe de processus.", lien: '/virtualisation/#conteneur-et-machine-virtuelle' },
  { terme: 'Hôte', definition: "Machine qui fait tourner Docker. Dans ce projet, c'est ta machine virtuelle.", lien: '/virtualisation/#qui-héberge-qui', formes: ["hôte(?! d')"] },
  { terme: 'Image', definition: "Modèle à partir duquel on lance des conteneurs : un ensemble de fichiers prêts à l'emploi.", lien: '/virtualisation/#image-et-conteneur', formes: ["images?(?! (?:ISO|d'installation|Debian|«))"] },
  { terme: 'Docker Engine', definition: "Nom complet de Docker : le démon qui fait le travail et la commande `docker`.", lien: '/virtualisation/#ce-quon-installe' },
  { terme: 'Démon Docker', definition: "Programme qui tourne en arrière-plan et fait tout le travail de Docker.", lien: '/virtualisation/#ce-quon-installe' },
  { terme: 'Docker Compose', definition: "Outil qui gère plusieurs conteneurs, décrits dans un seul fichier.", lien: '/virtualisation/#ce-quon-installe', formes: ['Docker Compose', 'Compose'] },
  { terme: 'Socket Unix', definition: "Fichier spécial qui permet à deux programmes d'une même machine de communiquer sans réseau.", lien: '/virtualisation/#installer-docker', formes: ['sockets? Unix'] },

  // Premiers pas
  { terme: 'Docker Hub', definition: "Bibliothèque publique d'images. Dans ce projet, seules Alpine et Debian peuvent en venir.", lien: '/premiers-pas/#lancer-un-conteneur' },
  { terme: 'Tag', definition: "Étiquette qui désigne une version d'image, comme `12-slim` dans `debian:12-slim`.", lien: '/premiers-pas/#lancer-un-conteneur', formes: ['tags?'] },

  // Dockerfile
  { terme: 'Dockerfile', definition: "Recette d'une image : une suite d'instructions que Docker suit de haut en bas.", lien: '/docker/#ton-premier-dockerfile', formes: ['Dockerfiles?'] },
  { terme: 'Alpine', definition: "Distribution Linux minuscule. Avec Debian, c'est l'une des deux bases autorisées par le sujet.", lien: '/docker/#ton-premier-dockerfile' },
  { terme: 'Couche', definition: "Modifications apportées par une instruction du Dockerfile. Une image est une pile de couches.", lien: '/docker/#les-couches-et-le-cache', formes: ['couches?'] },
  { terme: 'Cache', definition: "Réserve de couches déjà fabriquées, que Docker réutilise pour aller plus vite.", lien: '/docker/#les-couches-et-le-cache', formes: ['le cache'] },
  { terme: 'Contexte', definition: "Dossier que Docker reçoit pour fabriquer une image. `COPY` ne peut rien prendre en dehors.", lien: '/docker/#les-couches-et-le-cache', formes: ['contexte'] },
  { terme: 'PID 1', definition: "Programme principal d'un conteneur. Quand il se termine, le conteneur s'arrête. C'est lui qui reçoit les signaux.", lien: '/docker/#le-programme-principal-ou-pid-1' },
  { terme: 'Zombie', definition: "Processus terminé dont personne n'a encore lu le code de sortie.", lien: '/docker/#le-programme-principal-ou-pid-1', formes: ['zombies?'] },
  { terme: "Script d'entrée", definition: "Script lancé à chaque démarrage d'un conteneur, qui prépare le terrain puis laisse la place au programme principal.", lien: '/docker/#préparer-le-terrain-avec-un-script-dentrée', formes: ["scripts? d'entrée"] },
  { terme: 'exec', definition: "Commande du shell qui remplace le script en cours par un autre programme, sans changer son PID.", lien: '/docker/#préparer-le-terrain-avec-un-script-dentrée', formes: [] },

  // Compose
  { terme: 'YAML', definition: "Format de fichier fait pour ranger des réglages. Ce sont les espaces en début de ligne qui disent ce qui est rangé dans quoi.", lien: '/docker-compose/#lire-et-écrire-du-yaml' },
  { terme: 'Service', definition: "Dans un fichier Compose, description d'un conteneur. Son nom permet aux autres de le trouver.", lien: '/docker-compose/#ton-premier-fichier-compose', formes: ['services?'] },
  { terme: 'Règle de redémarrage', definition: "Règle qui dit à Docker quand relancer un conteneur arrêté. En anglais : restart policy.", lien: '/docker-compose/#redémarrer-tout-seul-après-une-panne', formes: ['règles? de redémarrage', 'restart polic(?:y|ies)'] },
  { terme: 'Test de santé', definition: "Commande que Docker lance régulièrement pour savoir si un programme répond vraiment. En anglais : healthcheck.", lien: '/docker-compose/#attendre-quun-autre-service-soit-prêt', formes: ['tests? de santé', 'healthchecks?'] },

  // Données, réseau, secrets
  { terme: 'Volume', definition: "Espace de stockage qui continue d'exister quand on supprime le conteneur.", lien: '/volumes/#un-conteneur-oublie-tout', formes: ['volumes?(?! nommés?)'] },
  { terme: 'Volume nommé', definition: "Volume créé et géré par Docker, désigné par un nom.", lien: '/volumes/#volume-nommé-ou-dossier-branché-directement', formes: ['volumes? nommés?'] },
  { terme: 'Bind mount', definition: "Dossier de la machine branché directement dans un conteneur, désigné par son chemin. Interdit par le sujet pour les deux stockages.", lien: '/volumes/#volume-nommé-ou-dossier-branché-directement', formes: ['bind mounts?', 'montages? directs?'] },
  { terme: 'UID', definition: "Numéro d'un utilisateur. C'est lui, et non le nom, que Linux enregistre avec chaque fichier.", lien: '/volumes/#à-qui-appartiennent-les-fichiers' },
  { terme: 'Réseau Docker', definition: "Réseau privé, à l'intérieur de la machine, qui relie des conteneurs entre eux.", lien: '/reseaux/#isolés-par-défaut', formes: ['réseaux? Docker'] },
  { terme: 'Publier un port', definition: "Rediriger un port de la machine vers un conteneur, pour le rendre joignable de l'extérieur.", lien: '/reseaux/#ouvrir-une-porte-vers-lextérieur', formes: ['ports? publiés?', 'publier (?:un|de) port'] },
  { terme: 'Bridge', definition: "Type de réseau Docker le plus courant : un réseau privé à l'intérieur d'une seule machine.", lien: '/reseaux/#ce-que-demande-le-projet', formes: [] },
  { terme: 'Secret', definition: "Mot de passe ou clé, transmis à un conteneur sous forme de fichier dans `/run/secrets/`.", lien: '/secrets/#régler-nest-pas-protéger', formes: ['secrets?'] },
  { terme: 'Git', definition: "Outil qui garde l'historique d'un dossier. C'est avec lui que tu rends ton projet.", lien: '/secrets/#git-en-bref' },
  { terme: 'Commit', definition: "Photo des fichiers à un moment donné, enregistrée par Git avec un message.", lien: '/secrets/#git-en-bref', formes: ['commits?'] },
  { terme: 'Dépôt Git', definition: "Dossier suivi par Git, avec tout son historique.", lien: '/secrets/#git-en-bref', formes: ['dépôts?(?: Git)?(?! de paquets)'] },

  // Services
  { terme: 'PHP-FPM', definition: "Programme qui exécute les fichiers PHP de WordPress. Il attend les demandes de NGINX sur le port 9000.", lien: '/wordpress/#wordpress-a-besoin-dun-cuisinier' },
  { terme: 'FastCGI', definition: "Protocole avec lequel un serveur web confie l'exécution d'une page à un autre programme.", lien: '/wordpress/#wordpress-a-besoin-dun-cuisinier' },
  { terme: 'Empreinte', definition: "Suite de caractères calculée à partir d'un fichier. Si le fichier change, l'empreinte change.", lien: '/wordpress/#étape-1-la-recette', formes: ['empreintes?'] },
  { terme: 'WP-CLI', definition: "Outil officiel qui pilote WordPress avec des commandes, sans navigateur.", lien: '/wordpress/#étape-1-la-recette' },
  { terme: 'Fonction', definition: "Dans un script, suite de commandes à laquelle on donne un nom pour la réutiliser.", lien: '/wordpress/#étape-3-le-script-dentrée', formes: [] },
  { terme: 'Idempotent', definition: "Se dit d'un script qu'on peut relancer autant de fois qu'on veut sans rien casser.", lien: '/wordpress/#étape-3-le-script-dentrée' },
  { terme: 'Reverse proxy', definition: "Serveur placé devant d'autres programmes. Il reçoit les demandes à leur place et les leur transmet.", lien: '/nginx/#ce-quon-va-obtenir', formes: ['reverse proxy'] },
  { terme: 'Certificat', definition: "Carte d'identité d'un site, signée par quelqu'un qui s'en porte garant.", lien: '/nginx/#le-certificat', formes: ['certificats?'] },
  { terme: 'Clé privée', definition: "Fichier secret qui permet à un serveur de prouver que son certificat est bien le sien.", lien: '/nginx/#le-certificat', formes: ['clés? privées?'] },
  { terme: 'Auto-signé', definition: "Se dit d'un certificat signé par son propre créateur. Les échanges sont chiffrés, mais personne ne garantit l'identité du site.", lien: '/nginx/#le-certificat', formes: ['auto-signés?'] },
  { terme: 'Négociation TLS', definition: "Premiers échanges d'une connexion chiffrée, où les deux côtés se mettent d'accord sur une clé.", lien: '/nginx/#les-versions-de-tls' },
  { terme: 'Directive', definition: "Un réglage dans le fichier de NGINX. Il se termine par un point-virgule.", lien: '/nginx/#étape-2-les-réglages', formes: ['directives?'] },

  // Terminer
  { terme: 'Makefile', definition: "Fichier qui range des commandes sous un nom. `make` les exécute.", lien: '/makefile/#à-quoi-il-sert' },
  { terme: 'Markdown', definition: "Format de texte simple, où quelques symboles font les titres, les listes et l'italique.", lien: '/documentation/' },
];
