Le serveur ne peut pas lire tes messages, tes fichiers ni tes appels. Il voit en revanche que des appareils se connectent, et il faut lui faire confiance pour ne pas le noter.

## Selon la personne en face {#who}

| Qui | Ce qu’elle peut lire ou voir | Ce qu’elle ne peut pas |
|---|---|---|
| Le serveur | adresses internet, heures de connexion, nombre d’enveloppes | textes, fichiers, voix, noms, membres d’un groupe |
| Ton fournisseur d’accès | que tu te connectes à ce serveur | le reste |
| Quelqu’un qui copie la base de données | des blocs chiffrés et [ce tableau](/wiki/what-is-stored) | tes messages, ton mot de passe, ton identifiant en clair |
| Un ami | ce que tu lui envoies, tes confirmations | ton adresse internet, tes autres discussions |
| Qui tient ton appareil ouvert | tout ce que tu lis | rien ne l’arrête |

## Qui parle à qui {#who-talks}

Nous n’en gardons aucune trace. La base de données n’a ni expéditeur, ni destinataire, ni liste de contacts. Aucune adresse internet n’y est inscrite. Le serveur web ne tient pas de journal des visites.

C’est une règle de notre programme, pas une impossibilité. Un serveur modifié pourrait observer les connexions pendant qu’elles ont lieu et en déduire des liens. Pour ne pas dépendre de nous, tu peux utiliser Tor dans les applications, ou [ton propre serveur](/wiki/self-hosting).

## Ce que QxChat ne protège pas {#not}

- **Ton adresse internet.** Le serveur la voit pendant la connexion, sauf avec Tor. Les applications ont un réglage « Utiliser Tor ». La page web se connecte directement.
- **Ce que fait ton ami.** Il peut copier, photographier, montrer.
- **La preuve d’un message.** Les messages sont signés : un destinataire peut prouver que tu les as écrits.
- **Les canaux publics.** Tout le monde peut les lire, l’opérateur du serveur aussi.
- **Un appareil piégé.** Un logiciel espion lit l’écran avant tout chiffrement.
- **La page web, contre l’opérateur.** Son code vient du serveur à chaque visite. Un opérateur malhonnête pourrait en servir un autre. L’application installée n’a pas ce défaut.
- **Le rythme.** Qui observe tout le réseau peut rapprocher un envoi et une arrivée. Le délai au hasard gêne ce calcul sans l’empêcher.

## Dans vingt ans {#later}

Une conversation copiée aujourd’hui pourrait être attaquée plus tard avec un ordinateur quantique. Les clés de tes messages et de tes appels joignent donc un échange classique et un échange post-quantique : il faudrait casser les deux. Il reste des exceptions, sans effet sur la lecture des messages : [la liste](/wiki/keys#exceptions).

## Ce qui n’est pas encore fait {#audit}

Aucune équipe extérieure n’a vérifié QxChat 2.0. [Ce que tu peux vérifier toi-même](/wiki/check-the-code). Une faille ? [Dis-le-nous](/security/report).
