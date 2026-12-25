Le contenu des messages et des appels est protégé par deux échanges de clés réunis : X25519, éprouvé depuis longtemps, et ML-KEM-768, conçu pour résister à un ordinateur quantique. Il faudrait casser les deux pour lire une discussion. Quelques fonctions autour restent classiques ; elles sont listées plus bas.

<!-- scene: keys -->

## Pourquoi dès maintenant {#why}

Aucun ordinateur quantique n’est assez puissant aujourd’hui. Mais quelqu’un peut enregistrer des données chiffrées maintenant et attendre. Une conversation privée doit rester fermée dans vingt ans.

ML-KEM est récent. Si une faille y était découverte, X25519 protégerait encore contre les ordinateurs actuels. C’est la raison de les réunir au lieu de choisir.

## Les algorithmes {#algorithms}

| Usage | Algorithme | Post-quantique |
|---|---|---|
| Clés d’une discussion | MLS avec X-Wing : X25519 + ML-KEM-768 | oui |
| Contenu et enveloppes | ChaCha20-Poly1305 | oui |
| Calcul des clés | HKDF, SHA-256 et SHA-384 | oui |
| Signature d’un appareil | ML-DSA-44 | oui |
| Clé de contact, propre à chaque discussion | SLH-DSA-SHA2-128s | oui |
| État des enveloppes reçues par la Poste | ML-DSA-65 | oui |
| Journal public et versions publiées | SLH-DSA-SHA2-128s | oui |
| Canal vers le serveur | TLS 1.3 et Noise, X25519 + ML-KEM-768 | oui |
| Appels | SFrame, AES-256-GCM, clé tirée de MLS | oui |
| Fichiers | ChaCha20-Poly1305 en flux (STREAM) | oui |
| Sauvegarde du compte | XChaCha20-Poly1305, clé tirée des 24 mots | oui |
| Mot de passe et phrase secrète | Argon2id | sans objet |

La suite MLS s’appelle `MLS_128_MLKEM768X25519_CHACHA20POLY1305_SHA384_MLDSA44`. Les signatures SLH-DSA sont lentes et volumineuses, mais ne reposent que sur une fonction de hachage. Elles servent aux clés qui durent.

## Les exceptions {#exceptions}

Un attaquant doté d’un ordinateur quantique pourrait agir sur ces points :

| Où | Ce qui reste classique | Conséquence |
|---|---|---|
| [Jetons](/wiki/tokens) | signature aveugle RSA de 2 048 bits | faux jetons, donc abus du serveur |
| Connexion au compte | authentification d’OPAQUE | attaque de la connexion en direct |
| Certificat du site | ECDSA P-384 ou RSA de 3 072 bits au moins | se faire passer pour le site, en direct |
| Appel, entre l’appareil et le relais | DTLS-SRTP du navigateur | voir l’extérieur des paquets ; le son et l’image restent chiffrés par SFrame |

Aucune ne donne la clé d’une discussion.

## Où sont les clés {#where}

| Clé | Où | Durée |
|---|---|---|
| d’une époque | sur les appareils de la discussion | jusqu’au changement, puis 24 heures au plus pour les retards |
| d’un appareil | sur cet appareil seul | certificat de 90 jours, renouvelé |
| des 24 mots | nulle part ailleurs que chez toi | jusqu’à ce que tu en tires d’autres |
| du serveur | sur le serveur ; les applications connaissent les clés publiques | tant que le serveur existe |

## Ce que ces choix ne prouvent pas {#limits}

De bons algorithmes ne garantissent pas un programme sans faute. Les bibliothèques viennent de projets publics comme OpenMLS et RustCrypto. L’assemblage est à nous, et aucune équipe extérieure ne l’a encore vérifié.
