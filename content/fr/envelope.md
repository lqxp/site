Ton appareil chiffre le message deux fois, puis le glisse dans une enveloppe de 4 096 octets, toujours la même taille. Le serveur la garde au plus sept jours et ne peut pas l’ouvrir.

<!-- scene: message -->

## Le trajet {#path}

Le serveur a trois parties. Deux servent ici : le **Guichet** tient les comptes, la **Poste** transporte les enveloppes. [Les parties du serveur](/wiki/big-picture).

1. Ana écrit à Léo. Le texte n’existe en clair que sur son téléphone.
2. MLS chiffre et signe le texte. La clé vient de la discussion et ne sert que pour ce message.
3. Le résultat est complété par des zéros, puis scellé dans une enveloppe de 4 096 octets. Un « ok » et un long message ont la même taille.
4. Un jeton paie l’envoi. Le Guichet l’a signé à l’aveugle : il ne pourra pas le reconnaître.
5. La Poste vérifie le jeton et range l’enveloppe sous une étiquette qui change à chaque heure. Elle ne voit ni compte, ni groupe, ni texte.
6. Le téléphone de Léo demande des étiquettes, pas un nom. Il garde l’enveloppe dont le code est le sien et vérifie la preuve signée par la Poste.
7. Il retire le scellé, déchiffre, vérifie la signature d’Ana et affiche le texte.

## Deux chiffrements, l’un dans l’autre {#layers}

Le premier est celui de MLS, le protocole de groupe décrit par la RFC 9420. Il chiffre le contenu et porte la signature ML-DSA-44 de l’appareil qui envoie. Une discussion à deux est un groupe de deux.

Le second est l’enveloppe. Un message MLS montre un numéro de groupe et un numéro d’époque, c’est-à-dire l’état des clés du groupe. L’enveloppe cache les deux. Sa clé est dérivée pour un seul appareil, une seule époque et un seul numéro de message.

## Le format de l’enveloppe {#format}

| Champ | Taille | Rôle |
|---|---|---|
| Sel | 16 octets | tiré au hasard, il rend chaque clé unique |
| Longueur | 2 octets | chiffrée, taille réelle du message MLS |
| Message MLS | 4 062 octets au plus | chiffré |
| Zéros | le reste | chiffrés, vérifiés à l’ouverture |
| Sceau | 16 octets | Poly1305 : toute modification fait échouer l’ouverture |

La clé est `HKDF(clé de l’envoi, sel)` et le chiffrement ChaCha20-Poly1305. L’étiquette entre dans le calcul du sceau : une enveloppe ne peut pas être rangée sous une autre étiquette.

Un texte fait au plus 1 024 octets et tient donc toujours dans une enveloppe.

## L’étiquette {#label}

La Poste range les enveloppes par étiquette. Une étiquette fait 32 octets :

| Partie | Taille | Contenu |
|---|---|---|
| Heure | 16 bits | le numéro de l’heure en cours |
| Classe | 1 bit | au plus 32 appareils dans la discussion, ou davantage |
| Case | 14 bits, 20 pour les grands groupes | valeur calculée avec une clé de la discussion, nouvelle à chaque heure |
| Hasard | le reste des 16 premiers octets | différent pour chaque enveloppe |
| Code | 16 octets | HMAC que seuls les membres peuvent calculer |

Ton appareil demande une case. Plusieurs discussions peuvent tomber dans la même : il reçoit tout, contrôle le code et ne garde que ce qui est à lui. D’une heure à l’autre, rien dans les étiquettes ne relie deux cases.

## L’envoi {#sending}

- L’envoi attend un court délai tiré au hasard : de 0,5 à 3 secondes, ou de 2 à 20 secondes avec le profil Maximum.
- Il passe dans un canal Noise, à l’intérieur de TLS. Les deux échanges de clés joignent X25519 et ML-KEM-768.
- Il porte un [jeton](/wiki/tokens) à usage unique, sans nom de compte.
- Il a un numéro tiré au hasard, gardé 49 heures : si le réseau coupe et que l’appareil recommence, l’enveloppe n’est pas déposée deux fois.

## L’arrivée {#arrival}

La Poste ajoute chaque enveloppe à un arbre de Merkle, une liste qui ne peut que grandir. Quand des messages arrivent, elle signe l’état de l’arbre toutes les deux secondes environ avec ML-DSA-65.

L’application n’affiche rien avant d’avoir vérifié deux choses :

1. l’enveloppe figure dans un arbre signé ;
2. cet arbre prolonge celui qu’elle connaissait déjà.

Chaque message porte aussi un compteur. S’il en manque un, l’application voit le trou.

Un accusé de réception part dans une enveloppe comme les autres. L’indication « écrit… » n’est jamais enregistrée : la Poste la relaie, puis l’oublie.

## Ce qui ne tient pas dans une enveloppe {#objects}

Un grand changement de groupe voyage en objet chiffré, de 15 360 ou 59 392 octets. Le message contient l’adresse et la clé de l’objet.

Un fichier, jusqu’à 100 Mo, est coupé en morceaux de cette taille. Chaque morceau est chiffré avec ChaCha20-Poly1305 et contrôlé dès son arrivée. La Poste apprend la taille du fichier à 12 % près environ, et le nombre de destinataires arrondi à une puissance de deux.

## Ce que le serveur voit {#seen}

| Il voit | Il ne voit pas |
|---|---|
| l’adresse internet de la connexion, sauf avec Tor | le texte, la photo, le nom du fichier |
| les cases demandées et l’heure | le compte ou le groupe qui les demande |
| le nombre d’enveloppes | le type de contenu : texte, réaction ou accusé |

Voir une adresse n’est pas la garder. Le serveur n’écrit aucune adresse internet. À côté d’une enveloppe, il note son ordre d’arrivée et son jour ; les états signés permettent d’en déduire l’heure à peu près. C’est une règle de notre programme : un serveur modifié pourrait noter ce qu’il voit passer.

Pour la suite : [les groupes](/wiki/groups), [les algorithmes](/wiki/keys), [ce que le serveur garde](/wiki/what-is-stored).
