Chaque envoi coûte un jeton à usage unique. Le Guichet en donne un nombre limité à chaque compte, mais il les signe à l’aveugle : quand un jeton est dépensé, personne ne peut le rattacher au compte qui l’a reçu.

## Le problème {#problem}

Sans limite, un programme pourrait noyer le serveur ou un groupe. Une limite par compte obligerait la Poste à savoir quel compte envoie. Les jetons séparent les deux questions : « as-tu un compte ? » au Guichet, « as-tu encore un jeton ? » à la Poste.

## La signature à l’aveugle {#blind}

1. L’appareil tire un numéro au hasard et le masque.
2. Il se connecte au Guichet avec son compte. Le Guichet signe le numéro masqué, sans le voir.
3. L’appareil retire le masque. Il lui reste un numéro et une signature valable.
4. Plus tard, il les donne à la Poste, sur une autre connexion et sans compte.
5. La Poste contrôle la signature avec la clé publique, puis note le numéro pour refuser un second usage.

Le Guichet n’a jamais vu ce numéro. Même en comparant leurs données, les deux parties ne peuvent pas relier le jeton au compte par le calcul. L’heure et l’adresse internet restent visibles pendant la connexion ; les appareils prennent donc leurs jetons d’avance.

## Les détails {#details}

| | |
|---|---|
| Norme | Privacy Pass, RFC 9578, type 2 ; signature aveugle RSA de 2 048 bits, RFC 9474 |
| Clés | une par usage et par jour, inscrites d’avance au [journal public](/wiki/public-log) |
| Usages séparés | dépôt, réception, envoi et lecture d’objets, « écrit… », appel, signalement… |
| Limite | 10 000 jetons par compte et par jour, réglage par défaut |
| Compteur | en mémoire seulement, jamais dans la base |
| Jetons dépensés | gardés 3 jours, puis effacés |

Une clé de signature propre à une seule personne permettrait de la suivre. L’application refuse donc toute clé absente du journal public, et deux clés différentes pour le même usage et le même jour.

## Sa limite {#quantum}

RSA ne résiste pas à un futur ordinateur quantique. Qui en aurait un pourrait fabriquer de faux jetons, donc abuser du serveur. Il ne pourrait pas lire de message, ni retrouver qui a reçu un jeton : le masque ne repose pas sur la difficulté de RSA.
