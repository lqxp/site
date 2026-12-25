Le serveur est un seul programme, `qxp`, découpé en trois parties : le Guichet connaît les comptes, la Poste transporte les enveloppes, la Vitrine montre ce qui doit être public. Aucune des trois ne détient de quoi lire un message.

## Ce que fait chaque partie {#parts}

| Partie | Son travail | Ce qu’elle connaît | Ce qu’elle ne voit pas |
|---|---|---|---|
| **Guichet** | inscription, connexion, [jetons](/wiki/tokens) | les comptes, sans identifiant en clair | les enveloppes, les discussions |
| **Poste** | [enveloppes](/wiki/envelope), fichiers, sauvegardes | des étiquettes et des blocs chiffrés | les comptes, les sessions, les groupes |
| **Vitrine** | [journal public](/wiki/public-log) | des clés publiques, des empreintes | tout le reste |

Pendant un appel, deux autres pièces travaillent, sans rien écrire dans la base : le **Studio** met les appareils en relation, le **Pons** relaie le son et l’image. Voir [les appels](/wiki/calls).

## Pourquoi séparer {#why}

Savoir qui a un compte est nécessaire pour ouvrir une session. Savoir où déposer une enveloppe est nécessaire pour la transmettre. Mis ensemble, les deux diraient qui écrit et quand. La Poste reçoit donc un jeton qui prouve « cet appareil a droit à un envoi », et rien d’autre.

## Comment la séparation tient {#how}

- Chaque partie a son module, ses clés et son compte dans la base de données PostgreSQL.
- Chaque compte n’a accès qu’à son propre espace. Au démarrage, chaque partie le contrôle : si son compte peut lire l’espace d’une autre, elle refuse de démarrer.
- Les appareils ouvrent une connexion différente pour chacune, sans reprise de session TLS entre elles.

> La séparation est faite dans un même programme, sur une même machine. Elle limite les erreurs et ce que révèle une base copiée. Elle n’arrête pas un opérateur qui modifie le programme.

## Le trajet d’une connexion {#connection}

| Couche | Protection |
|---|---|
| TLS 1.3, jusqu’à nginx | X25519 et ML-KEM-768 ensemble |
| Noise, jusqu’à la partie visée | X25519 et ML-KEM-768 ensemble, avec la clé du serveur connue d’avance |
| Contenu, jusqu’à ton ami | MLS, puis l’enveloppe |

Le canal Noise protège les demandes au Guichet et les dépôts à la Poste. La réception passe par TLS seul : ce qui y circule est déjà chiffré, et la Poste signe ce qu’elle envoie.

## Le code {#code}

Le serveur et le cœur du protocole sont écrits en Rust. Le même cœur chiffre dans les applications et, compilé en WebAssembly, dans le navigateur.
