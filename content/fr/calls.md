Le son et l’image sont chiffrés sur ton appareil avec une clé tirée de la discussion. Ils passent par un relais du serveur, qui les transmet sans pouvoir les ouvrir.

<!-- scene: call -->

## Le déroulement {#steps}

1. Ton appareil annonce l’appel dans la discussion, comme un message chiffré. Il sonne 60 secondes.
2. Chaque appareil se présente au **Studio** avec un [jeton](/wiki/tokens). Le Studio lui donne un numéro tiré au hasard et transmet des blocs chiffrés entre participants.
3. Le son et l’image passent par le **Pons**, le relais.

## Le chiffrement {#encryption}

| Couche | Entre qui | Algorithmes |
|---|---|---|
| SFrame (RFC 9605) | les participants | AES-256-GCM, SHA-512, clé tirée de MLS |
| Signature | chaque appareil et les autres | ML-DSA-44, chaque seconde |
| DTLS-SRTP | l’appareil et le relais | celui du navigateur, classique |

La clé SFrame est nouvelle à chaque entrée dans un appel et à chaque époque du groupe. Comme elle vient de MLS, elle profite du même échange de clés post-quantique que les messages.

Avec SFrame seul, un participant pourrait se faire passer pour un autre. C’est pourquoi chaque appareil signe, chaque seconde, l’empreinte de ce qu’il a envoyé.

## Ce que le relais voit {#relay}

| Il voit | Il ne voit pas |
|---|---|
| l’adresse internet des appareils connectés | le son, l’image, l’écran partagé |
| le nombre de participants, la durée, le débit | leur nom, leur compte, la discussion |
| quand quelqu’un parle | ce qu’il dit |

La voix part à un débit constant de 24 kbit/s, pour que la taille des paquets ne trahisse pas les mots. Pendant un silence, l’envoi s’arrête : le relais et le réseau peuvent donc savoir quand tu parles.

Le Studio et le Pons gardent tout en mémoire. Ils n’écrivent ni table ni journal, et tout disparaît avec le dernier participant.

## Ton adresse internet {#address}

Un appel passe toujours par le relais, même à deux. Ton ami ne reçoit donc jamais ton adresse. Le serveur la voit pendant l’appel.

## Dans un groupe {#groups}

Un groupe peut réserver le lancement des appels à son propriétaire et à ses administrateurs. Quand quelqu’un est retiré du groupe, l’époque change et il n’a plus la clé de l’appel.
