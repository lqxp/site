Pendant l’alpha, il faut un lien d’invitation. Tu choisis ensuite un identifiant, un nom et un mot de passe, puis tu mets 24 mots à l’abri.

## Les étapes {#steps}

1. Ouvre le lien d’invitation. Il sert pour un seul compte.
2. Choisis ton **identifiant** : au moins 2 caractères. Il sert à te connecter et personne d’autre ne le voit.
3. Choisis le **nom que voient tes amis**. Tu pourras le changer.
4. Choisis un **mot de passe** d’au moins 10 caractères.
5. Ajoute une image, ou passe cette étape.
6. Garde tes **24 mots** : télécharge le fichier, ou note les mots et retape les trois qu’on te demande.

## Les 24 mots {#words}

Ils servent quand tu as perdu ton mot de passe ou tous tes appareils. L’application les tire au hasard sur ton appareil (256 bits, liste BIP-39) et ne les envoie jamais au serveur.

> Sans eux ni ton mot de passe, ton compte est perdu. Nous ne pouvons pas le rouvrir.

- Le fichier s’appelle `qxchat-24-words.txt`. Il contient les mots en clair : qui l’ouvre peut prendre ton compte.
- Range-le hors de l’appareil : une clé USB, un gestionnaire de mots de passe, une feuille de papier.
- Si tu recommences cette étape, de nouveaux mots sont tirés et l’ancien fichier ne marche plus.

## Mot de passe oublié {#forgotten}

Sur la page de connexion, choisis « Mot de passe oublié ». Donne ton identifiant et tes 24 mots, puis un nouveau mot de passe. Voir aussi [ce que les mots ramènent](/wiki/lock-and-backups#restore).

## Changer de mot de passe, supprimer le compte {#change}

Changer de mot de passe déconnecte tes autres appareils. Supprimer le compte efface sa ligne sur le serveur ; les messages déjà reçus par tes amis restent chez eux.

## Ce que le serveur reçoit {#server}

- **Le mot de passe** ne quitte pas l’appareil. Le protocole OPAQUE prouve que tu le connais sans l’envoyer. Le calcul passe par Argon2id (64 Mio, 3 passes), qui ralentit les essais.
- **L’identifiant** n’est pas enregistré. Le serveur en garde une empreinte, HMAC-SHA-256, dont la clé se trouve hors de la base de données.
- **Les 24 mots** ne sont jamais envoyés.

Un compte inutilisé pendant 180 jours est supprimé.
