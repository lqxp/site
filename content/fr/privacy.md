Ce texte dit ce que le serveur public de QxChat 2.0 reçoit, ce qu’il garde et pendant combien de temps. Il décrit ce que fait le programme, avec les réglages livrés avec lui.

## 1. Qui est responsable {#controller}

QxChat est un logiciel que chacun peut installer. La personne qui tient le serveur que tu utilises est responsable de ce qu’il garde :

- sur notre serveur public, `qxch.at`, c’est nous, et ce texte s’applique ;
- sur le serveur d’un ami ou d’une communauté, c’est la personne qui le tient : demande-lui ses règles ;
- sur ton propre serveur, c’est toi.

Notre nom et nos adresses sont dans les [mentions légales](/legal#publisher). Pour toute question sur tes données : [contact@qxch.at](mailto:contact@qxch.at).

## 2. Ce que nous refusons {#principles}

- **Demander qui tu es.** QxChat ne demande ni adresse mail, ni numéro de téléphone, ni vrai nom.
- **Vendre ou louer des données.** Il n’y a pas de publicité.
- **Compter ce que tu fais.** Ni l’application ni ce site ne contiennent d’outil de mesure ou de rapport envoyé à un tiers.
- **Noter les visites.** Le serveur ne tient pas de journal des adresses internet.

## 3. Ce que le serveur garde {#retention}

| Quoi | Ce que c’est | Combien de temps |
|---|---|---|
| Ton compte | une empreinte de ton identifiant, de quoi contrôler ton mot de passe sans le connaître, le jour de création, la semaine de ta dernière connexion, tes badges | jusqu’à ce que tu le supprimes, ou après 180 jours sans connexion |
| Tes appareils | pour chacun, un numéro, une clé publique et une heure de fin | 365 jours, prolongés quand l’appareil sert |
| Tes messages | des enveloppes chiffrées, avec une étiquette et un jour ; ni expéditeur, ni destinataire | 7 jours au plus |
| Tes fichiers | des blocs chiffrés | 7 jours au plus |
| La sauvegarde de ton compte | un bloc chiffré, rattaché à aucun compte | 180 jours sans renouvellement |
| Une invitation à s’inscrire | une empreinte du code, son dernier jour | jusqu’à son usage ou sa fin |
| Un signalement envoyé depuis l’application | un texte chiffré pour les administrateurs, avec son jour ; ton compte n’y est pas noté | 30 jours |
| Un canal public | ses messages, que tout le monde peut lire | sans limite |
| Le journal public | des clés et des empreintes, pour repérer une fausse version ou une fausse clé | sans limite |
| Le journal d’administration | les actions des administrateurs, à l’heure près ; un badge donné y laisse l’empreinte de l’identifiant | sans limite |

Le serveur connaît seulement la semaine de ta dernière connexion. Un compte abandonné est donc supprimé entre 180 et 193 jours après elle.

Quelques éléments vivent encore moins longtemps, comme le code court d’une invitation : 10 minutes. [Le tableau complet est dans le manuel](/wiki/what-is-stored).

## 4. Ce que le serveur voit sans le garder {#seen}

Pendant que tu es connecté, le serveur voit ton adresse internet et l’heure. Il en a besoin pour te répondre et pour freiner les abus. Il ne les enregistre pas. Les applications passent par Tor, sauf si tu l’éteins dans les réglages : le serveur ne voit alors pas ton adresse. La page web se connecte directement.

Pendant un appel, le son et l’image passent par notre relais. Il ne peut pas les ouvrir. Il voit les adresses internet et les moments où quelqu’un parle, et n’en garde rien.

Le serveur ne peut pas lire tes messages, tes fichiers ni tes appels. Il ne reçoit ni ton mot de passe, ni tes 24 mots, ni la liste de tes contacts, ni celle de tes groupes. Nous n’enregistrons pas qui parle à qui. C’est une règle de notre programme, pas une impossibilité : [ce qui est protégé, et ce qui ne l’est pas](/wiki/what-is-protected).

## 5. Pourquoi {#use}

Nous utilisons ces données pour trois choses : ouvrir ton compte, remettre tes messages et tes appels, protéger le service des abus. Jamais pour dresser un portrait de toi, ni pour entraîner un modèle d’intelligence artificielle.

En droit européen, les deux premières reposent sur le contrat entre toi et nous, les [conditions](/terms). La troisième repose sur notre intérêt légitime à garder le service debout.

## 6. Ce qui reste sur ton appareil {#device}

L’application garde tes messages, tes contacts et tes clés dans un coffre chiffré, sur ton appareil. Dans un navigateur, ce coffre est dans l’espace que le navigateur réserve à la page, avec tes réglages. Effacer les données du navigateur l’efface aussi.

Sur Android, l’application demande :

- **le micro**, pour les appels et les messages vocaux ;
- **les notifications**, pour te prévenir ;
- **le partage d’écran**, chaque fois que tu en lances un ;
- le droit de rester ouverte en arrière-plan, pour recevoir tes messages sans passer par le service de notification de Google.

Elle ne demande ni tes contacts, ni ta position. Les autorisations se retirent dans les réglages du téléphone.

## 7. Qui d’autre reçoit quelque chose {#sharing}

- **Tes amis** reçoivent ce que tu leur envoies, ton nom et ton image. Ils peuvent les garder.
- **Les administrateurs du serveur** lisent les signalements qu’on leur envoie.
- **L’hébergeur du réseau**, nommé dans les [mentions légales](/legal#hosting), transporte des données chiffrées.
- **Le réseau Tor**, quand il est allumé, transporte ta connexion.
- **Une autorité**, si la loi nous y oblige. Nous ne pouvons remettre que ce que nous avons : le tableau de la section 3. Pas de messages lisibles, pas d’adresse internet, pas de liste de contacts.

Personne d’autre. Les mises à jour des applications viennent du serveur QxChat lui-même.

### Quand tu visites ce site {#website}

Le site getqxchat.com passe par le réseau de **Cloudflare, Inc.** Ton navigateur se connecte à Cloudflare, qui [déchiffre la demande](https://developers.cloudflare.com/fundamentals/concepts/how-cloudflare-works/), puis la transmet à notre serveur et te rend la réponse. Cloudflare voit donc ton adresse internet, les pages que tu ouvres et ce que ton navigateur envoie avec chaque demande. Il [donne aussi ton adresse](https://developers.cloudflare.com/fundamentals/reference/http-headers/) à notre serveur.

Selon [sa propre politique](https://www.cloudflare.com/privacypolicy/), Cloudflare traite ces informations pour les sites qui l’utilisent, s’en sert aussi pour repérer et bloquer les attaques, et les garde surtout aux États-Unis et dans l’Espace économique européen.

Ce site ne pose aucun cookie. Il retient seulement ton choix de thème, clair ou sombre, dans ton navigateur.

## 8. Supprimer ton compte {#deletion}

Dans les réglages, choisis « Supprimer le compte » et donne ton mot de passe. Le serveur efface aussitôt ton compte, tes appareils, tes badges et ta sauvegarde. L’application efface son coffre.

Il reste après cela :

- ce que tes amis ont déjà reçu, chez eux ;
- les enveloppes encore en attente, 7 jours au plus ;
- une copie dans nos sauvegardes chiffrées, 30 jours au plus ;
- les lignes du journal public et du journal d’administration, qui ne s’effacent pas.

Si tu as perdu ton mot de passe, tes 24 mots permettent d’en choisir un autre. Sans l’un ni les autres, nous ne pouvons pas savoir que le compte est à toi : il s’effacera seul après 180 jours sans connexion.

## 9. Tes droits {#rights}

La loi te donne le droit de voir tes données, de les corriger, de les effacer, d’en limiter l’usage, de t’y opposer et d’en recevoir une copie. L’application te montre déjà ton nom, ton image et tes appareils, et te laisse les changer ou les effacer.

Pour le reste, écris à [contact@qxch.at](mailto:contact@qxch.at). Nous répondons en un mois au plus. Comme nous ne savons pas qui tu es, nous te demanderons de prouver que le compte est à toi, sans jamais te demander ton mot de passe ni tes 24 mots.

Tu peux aussi te plaindre à l’autorité de ton pays. En France, c’est la [CNIL](https://www.cnil.fr/fr/plaintes).

## 10. Où sont les données {#transfers}

Le serveur public est en France. L’adresse exacte des hébergeurs est dans les [mentions légales](/legal#hosting). Seule la visite de ce site passe par Cloudflare, qui peut traiter des données hors d’Europe.

## 11. Les enfants {#children}

QxChat n’est pas fait pour les moins de 13 ans. Les [conditions](/terms#accepting-these-terms) disent ce qu’il en est entre 13 et 15 ans. Si un enfant plus jeune a un compte, écris-nous.

## 12. Si ce texte change {#changes}

La nouvelle version est publiée ici, avec sa date. Un changement important est annoncé sur cette page et sur le Discord avant de s’appliquer.
