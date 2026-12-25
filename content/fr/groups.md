Un groupe partage une clé, et cette clé change à chaque arrivée et à chaque départ. Une personne retirée ne peut pas lire ce qui suit ; une personne ajoutée ne peut pas lire ce qui précède.

<!-- scene: group -->

## MLS {#mls}

QxChat utilise MLS, le protocole de groupe de la RFC 9420, avec la bibliothèque OpenMLS. Une discussion à deux est un groupe de deux et suit les mêmes règles.

- Chaque **appareil** est un membre. Quelqu’un qui a trois appareils y occupe trois places.
- L’état des clés s’appelle une **époque**. Toute modification du groupe en ouvre une nouvelle.
- Les clés forment un **arbre**. Pour en changer une, on ne prévient pas chacun séparément, mais des branches entières. Un grand groupe reste ainsi utilisable.

## Quand les clés changent {#when}

| Événement | Effet |
|---|---|
| un membre arrive | nouvelle époque ; il ne reçoit que la suite |
| un membre part ou est retiré | nouvelle époque, dont la clé ne lui est pas envoyée |
| un appareil est retiré d’un compte | la même chose, dans chacune de ses discussions |
| 50 messages envoyés par un appareil | il renouvelle ses clés |
| 24 heures après un message, 7 jours au plus | il renouvelle ses clés |

Ces renouvellements servent si une clé a été volée : après eux, le voleur ne peut plus suivre la discussion.

Les clés des deux époques précédentes sont gardées 24 heures au plus, pour les messages en retard. Puis elles sont effacées.

## Qui a le droit de quoi {#policy}

Les rôles, la façon d’entrer, la durée des messages et la liste des exclusions font partie de l’état chiffré du groupe. Le serveur ne les connaît pas et ne peut pas les faire respecter. Chaque application contrôle donc chaque changement. Si une application modifiée retire quelqu’un sans en avoir le droit, toutes les autres ignorent ce changement.

Deux membres qui n’ont pas les mêmes règles n’ont pas les mêmes clés : un désaccord se voit tout de suite.

## Une identité par discussion {#identity}

Dans chaque discussion, ton compte utilise une autre clé de contact. Deux membres de deux groupes différents ne peuvent pas savoir, à partir des clés, qu’il s’agit de la même personne. Un nom ou une photo identiques peuvent en revanche le montrer.

## Ce que voit le serveur {#server}

Des étiquettes, des enveloppes et des objets chiffrés. Il n’a ni numéro de groupe, ni liste de membres. Il voit un indice de taille : l’étiquette dit si une discussion compte plus de 32 appareils.
