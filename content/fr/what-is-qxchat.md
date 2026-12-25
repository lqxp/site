> Cette page décrit la première version, qui n’est plus en ligne. Elle est en cours de réécriture pour QxChat 2.0.

QxChat est une messagerie. On discute dans des salons ou à deux, on s’appelle, on partage son écran, on envoie des fichiers. Les messages sont chiffrés sur ton appareil avant de partir, et le serveur ne fait que les transmettre.

## Le compte {#the-account}

Tu choisis un nom et un mot de passe. À l’inscription, tu reçois aussi **12 mots de récupération** : écris-les, ils sont le seul moyen de choisir un nouveau mot de passe. QxChat ne demande jamais de numéro de téléphone ni d’adresse mail, et n’a nulle part où en garder.

## Les salons et leurs clés {#rooms-and-keys}

Chaque salon a sa propre clé, partagée par ses membres et jamais envoyée au serveur. Chaque message est chiffré en AES-256-GCM avec une clé tirée de celle du salon, et signé par la personne qui l’envoie. Le serveur vérifie la taille et la destination, puis transmet un texte chiffré qu’il ne peut pas lire.

Le serveur garde **en mémoire les 150 derniers messages de chaque salon** pour que ceux qui arrivent puissent rattraper. Ils ne sont jamais écrits sur le disque et disparaissent au redémarrage. Ton historique complet reste sur tes appareils.

## Les amis {#friends}

Ajouter un ami passe par QXP-PHANTOM. Les demandes sont scellées avec ML-KEM-768 et déposées dans une boîte que vous seuls pouvez retrouver. Le serveur garde l’enveloppe scellée 24 heures au plus et ne peut pas l’ouvrir. Il n’écrit pas qui l’a déposée ni qui l’a prise, mais quelqu’un qui contrôle le serveur en marche pourrait le déduire des adresses internet.

## Tes appareils {#your-devices}

QxCloudSync garde tes salons, tes clés et tes réglages à jour sur tous tes appareils. Le serveur transmet ces échanges chiffrés sans les garder ni les lire.

## Où ça marche {#where-it-runs}

- **Web :** dans le navigateur, rien à installer.
- **Ordinateur et téléphone :** les applications utilisent Tauri, donc la vue web du système plutôt qu’un navigateur entier.
- **Ton propre serveur :** un programme Rust, avec SQLite ou PostgreSQL. Voir [Installer ton serveur](/wiki/self-hosting).

## Ce que le serveur voit encore {#what-the-server-still-sees}

Le chiffrement cache ce que tu dis, pas tout ce que tu fais. Pendant que tu es en ligne, le serveur sait quel compte est connecté, quels salons il a rejoints et quand des messages passent. Il peut donc savoir qui parle avec qui, même à deux. Il ne garde ni adresse IP ni nom de navigateur dans ses journaux. La liste complète de ce qui est gardé, et combien de temps, est dans la [politique de confidentialité](/privacy).

## Un code libre {#open-source}

Tout est sous licence MIT : le serveur ([lqxp/lqxp](https://github.com/lqxp/lqxp)), le client web ([lqxp/client](https://github.com/lqxp/client)), les applications ([lqxp/app](https://github.com/lqxp/app)) et ce site ([lqxp/site](https://github.com/lqxp/site)). Les bugs vont dans les [tickets GitHub](https://github.com/lqxp/app/issues) ; pour discuter, il y a le [Discord](https://discord.wf/qxchat).
