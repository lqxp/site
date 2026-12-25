> La première version de QxChat n’est plus en ligne. Ce texte a été écrit pour elle et sera revu pour QxChat 2.0.

## 1. Qui nous sommes, et ce que ce texte couvre {#controller}

QxChat est fait par l’équipe QxChat, les personnes derrière l’organisation libre `lqxp`. Tu peux nous joindre à [contact@qxch.at](mailto:contact@qxch.at). Les signalements de sécurité suivent [/.well-known/security.txt](/.well-known/security.txt).

Cette politique couvre les applications QxChat (Android depuis Google Play ou en APK, iOS, ordinateur, et l’application web) et le logiciel serveur auquel elles se connectent, LQXP ([lqxp/lqxp](https://github.com/lqxp/lqxp)).

**La personne responsable de tes données dépend du serveur que tu utilises.** QxChat est un logiciel que tout le monde peut héberger. Qui tient le serveur auquel tu te connectes est responsable de ce que ce serveur garde :

- sur ton propre serveur, c’est toi ;
- sur le serveur d’un ami ou d’une communauté, c’est lui ou elle ;
- sur notre serveur public, `qxch.at`, c’est nous, et cette politique s’applique avec les réglages par défaut.

> Comme le code est ouvert, quelqu’un pourrait faire tourner un serveur modifié. Le contenu des messages reste illisible même dans ce cas, car il est chiffré sur ton appareil avant l’envoi. Si tu veux la garantie la plus forte, tiens le serveur toi-même.

## 2. Notre façon de voir tes données {#principles}

- **Nous demandons le moins possible.** Il n’y a aucun champ pour une adresse mail, un numéro de téléphone ou un vrai nom dans QxChat.
- **Nous n’utilisons les données que pour faire marcher le service.** Messages, appels, synchronisation des appareils et protection contre les abus. Jamais de publicité.
- **Nous ne vendons jamais de données.** Ni vente, ni location, ni échange. L’application ne contient aucun outil de publicité, de mesure d’audience, d’attribution ou de rapport de plantage.
- **Tu peux tout vérifier.** Le serveur, les applications et ce site sont libres, sous licence AGPL-3.0, et le [manuel](/wiki) explique comment chaque partie marche.

## 3. Ce que nous collectons, et pourquoi {#collected}

Ici, « collecter » veut dire envoyé au serveur ou gardé par l’application. La catégorie de la section Sécurité des données de Google Play est entre parenthèses.

| Quoi | Détail | Pourquoi |
| --- | --- | --- |
| Compte (informations personnelles) | Ton nom d’utilisateur, en minuscules, de 2 à 24 caractères. Ton mot de passe et tes 12 mots de récupération, gardés seulement sous forme d’empreintes Argon2id. Les jetons de session, gardés sous forme d’empreintes SHA-256 et valables 7 jours après ta dernière utilisation. | Te connecter, réinitialiser ton mot de passe, garder ta session ouverte |
| Ce que tu envoies (messages ; photos et vidéos ; audio ; fichiers) | Les messages des salons (jusqu’à 2 000 caractères), les enveloppes chiffrées, les réactions, les sondages, les pièces jointes (jusqu’à 25 Mo), les photos de profil (jusqu’à 10 Mo) et les bannières (jusqu’à 15 Mo). Les métadonnées des images sont retirées à l’envoi. | Remettre ce que tu choisis d’envoyer, au serveur que tu as choisi |
| Contacts (contacts ; social) | Les salons où tu es et ton rôle dans chacun, les étiquettes d’ami et de blocage, et ta liste d’amis sous la forme d’un bloc chiffré de 64 Kio au plus, que le serveur ne peut pas lire. | Ta liste d’amis, tes salons et les blocages |
| Appels et connexion (activité dans l’application) | Si tu es en ligne ou en train d’écrire, dans quels salons et appels tu es, les messages de mise en place des appels (transmis, jamais gardés), les identifiants de synchronisation des appareils, et des réglages comme ton choix de micro et de caméra. | Remettre les messages, les appels et la synchronisation ; retenir tes réglages |
| Appareil (identifiants d’appareil ; performances) | Un identifiant au hasard par installation, pour diriger la synchronisation entre tes appareils. La version de l’application quand elle cherche une mise à jour. Des compteurs contre les abus, gardés en mémoire seulement. | Synchronisation, mises à jour, protection contre les abus |

Nous ne collectons ni identifiant publicitaire ni IMEI, et il n’y a aucun événement de mesure d’audience.

> Pour les personnes de l’EEE et du Royaume-Uni, les bases légales sont : le contrat (tenir ton compte et remettre tes messages), notre intérêt légitime (sécurité et prévention des abus), et ton consentement pour les fonctions facultatives comme Tor, un STUN public ou Discord Rich Presence. Désactive la fonction ou supprime ton compte pour retirer ton consentement.

## 4. Réponses à la section Sécurité des données de Google Play {#safety}

| Question | Réponse |
| --- | --- |
| L’application collecte-t-elle des données ? | **Oui** : compte, contenu, contacts et données de connexion, seulement pour faire marcher la messagerie sur le serveur que tu as choisi (section 3). |
| Des données sont-elles partagées avec des tiers ? | **Aucune vente et aucun partage pour mesurer l’audience.** Les données ne vont que là où la fonction l’exige : à la personne qui tient le serveur que tu as choisi, à un relais TURN pendant les appels, au site d’un lien que tu envoies (pour son aperçu), et au serveur de mise à jour. Voir la section 8. Aucun outil de publicité, aucun outil Familles. |
| Les données sont-elles chiffrées en transit ? | **Oui** : HTTPS et WebSockets sécurisés, et le contenu des messages est en plus chiffré de bout en bout (sections 7 et 11). |
| Peut-on demander la suppression ? | **Oui** : dans l’application, ou par mail (section 10). |
| L’application a-t-elle eu un examen de sécurité indépendant ? | Pas encore. Le code est public sous licence AGPL-3.0, donc tout le monde peut l’examiner. |

## 5. Les autorisations Android {#permissions}

Les autorisations sensibles sont demandées quand tu utilises pour la première fois la fonction qui en a besoin, et tu peux les retirer à tout moment dans les réglages de ton téléphone. Dire non désactive seulement cette fonction.

| Autorisation | À quoi elle sert |
| --- | --- |
| `INTERNET` | Parler à ton serveur QxChat, envoyer et recevoir des fichiers, chercher les mises à jour. |
| `CAMERA` | Les appels vidéo et les photos que tu lances. Jamais en arrière-plan. |
| `RECORD_AUDIO` et `MODIFY_AUDIO_SETTINGS` | Les appels vocaux et les messages vocaux que tu lances, et le réglage de l’écho et du haut-parleur pendant les appels. |
| `POST_NOTIFICATIONS` | Les notifications de messages et d’appels, créées sur ton téléphone. QxChat n’utilise ni Firebase ni les notifications d’Apple. |
| `FOREGROUND_SERVICE` et `FOREGROUND_SERVICE_DATA_SYNC` | Garder la connexion chiffrée ouverte en arrière-plan, pour que les messages arrivent sans service de notification. |
| `WAKE_LOCK` | Empêcher le téléphone de couper un appel ou une synchronisation en cours. |
| `READ_MEDIA_IMAGES`, `READ_MEDIA_VIDEO`, `READ_MEDIA_AUDIO`, `READ_MEDIA_VISUAL_USER_SELECTED` (et `READ_EXTERNAL_STORAGE` sur Android 12 et avant) | Ouvrir seulement les photos, vidéos ou fichiers audio que tu choisis, pour les envoyer ou les mettre sur ton profil. |
| Caméra et micro (matériel) | Marqués comme facultatifs : la discussion écrite marche sur les appareils qui n’en ont pas. |

> Les versions publiées n’utilisent que des connexions chiffrées. Le HTTP non chiffré ne sert qu’à une personne qui développe et essaie un serveur sur sa propre machine (par exemple `127.0.0.1:4560`). L’application ne lit jamais ta position, tes contacts, tes SMS ni ton journal d’appels.

## 6. À quoi servent les données {#use}

- Faire marcher les comptes, les salons, les messages privés, les appels, les envois de fichiers, la synchronisation des appareils, les profils et les blocages.
- Les limites de débit et les vérifications contre les abus, avec des compteurs qui vivent en mémoire et ne dressent aucun profil de toi.
- Garder le service debout, avec des mesures de charge globales gardées en mémoire.

**Nous n’utilisons jamais tes données** pour la publicité, pour dresser un profil de toi, pour entraîner des modèles d’IA, ni pour les vendre ou les donner à des courtiers en données.

## 7. Ce que le chiffrement couvre {#e2ee}

- Les messages des salons privés sont chiffrés sur ton appareil en AES-256-GCM, avec une nouvelle clé pour chaque message, et signés en ECDSA P-256. Le serveur vérifie où va un message et sa taille, jamais ce qu’il dit.
- Le serveur garde en mémoire environ 150 messages récents par salon pour que chacun puisse rattraper. Ils ne sont jamais écrits sur le disque et sont perdus quand le serveur redémarre. Il n’y a pas de table d’historique des messages.
- Les demandes d’ami (QXP-PHANTOM) et la synchronisation des appareils (QxCloudSync) passent par des relais qui ne peuvent pas ouvrir ce qu’ils portent. Les demandes d’ami attendent dans des cases sans nom de compte, 24 heures au plus.
- **Une exception :** la personne qui tient un serveur peut créer un salon d’annonces officiel. Pour l’envoyer à tout le monde, le serveur a la clé de ce salon : considère donc que ce salon-là est lisible par elle.

## 8. Qui d’autre reçoit des données {#sharing}

| Qui | Ce qu’il reçoit | Pourquoi |
| --- | --- | --- |
| La personne qui tient le serveur que tu utilises | Ton compte, les messages chiffrés, la présence et les informations d’acheminement, les fichiers envoyés | Faire marcher le service auquel tu t’es connecté |
| Un relais TURN, choisi par cette personne | Le son et l’image chiffrés de l’appel, et les adresses IP de l’appel | Relier un appel quand la connexion directe échoue |
| Le site d’un lien que tu envoies | L’adresse IP du serveur et le lien (lu en 4 secondes au plus, gardé 5 minutes) | Montrer un aperçu du lien |
| Le serveur de mise à jour (`github.com/lqxp/app` ; Google Play pour les installations Play) | La version de l’application, pour en chercher une plus récente ; les mises à jour sont vérifiées avec minisign | Des mises à jour sûres |
| Les serveurs d’annuaire de Tor, seulement si tu actives Tor sur ordinateur | Le trafic normal dont Tor a besoin pour démarrer | Cacher ton adresse IP au serveur, facultatif |

Personne ne reçoit de données pour la publicité, la mesure d’audience ou l’attribution. Discord Rich Presence ne parle qu’à l’application Discord de ton propre ordinateur (il partage la version de l’application et ton système) et peut être désactivé. L’application n’ouvre que des liens vers `qxch.at`, `github.com`, `metrics.torproject.org`, des adresses mail et des numéros de téléphone.

### Quand tu visites ce site {#website}

Le site getqxchat.com passe par le réseau de **Cloudflare, Inc.** Ton navigateur se connecte à Cloudflare, qui [déchiffre la demande](https://developers.cloudflare.com/fundamentals/concepts/how-cloudflare-works/), puis la transmet à notre serveur et te rend la réponse. Cloudflare voit donc ton adresse internet, les pages que tu ouvres et ce que ton navigateur envoie avec chaque demande. Il [donne aussi ton adresse](https://developers.cloudflare.com/fundamentals/reference/http-headers/) à notre serveur.

Selon [sa propre politique](https://www.cloudflare.com/privacypolicy/), Cloudflare traite ces informations pour les sites qui l’utilisent, s’en sert aussi pour repérer et bloquer les attaques, et les garde surtout aux États-Unis et dans l’Espace économique européen.

## 9. Où les données sont gardées, et combien de temps {#retention}

- **Sur ton appareil :** un coffre local avec ta session, tes clés, tes salons et messages récents (environ 500 par salon) et tes réglages, plus un historique plus long d’environ 2 000 éléments. Avec le verrouillage de l’application, il est scellé par ton code (PBKDF2 en 250 000 tours, puis AES-GCM), et les secrets en mémoire sont effacés quand l’application se verrouille.
- **Sur le serveur, en mémoire seulement, perdu au redémarrage :** les messages récents des salons, les enveloppes des demandes d’ami (24 heures au plus), les compteurs contre les abus, les aperçus de liens (5 minutes) et les compteurs de connexions.
- **Sur le serveur, jusqu’à ce que tu les supprimes :** ton compte, tes sessions, tes clés publiques, tes étiquettes de blocage, ta liste d’amis chiffrée, les salons et les fichiers envoyés (jusqu’à environ 10 Go par serveur), dans SQLite ou PostgreSQL.
- Les sessions se ferment après 7 jours sans utilisation. Les votes des sondages sont gardés sous forme d’empreintes qu’on ne peut pas relier à toi. Si la personne qui tient le serveur fait des sauvegardes, leur durée dépend d’elle : demande-lui.

## 10. Supprimer ton compte et tes données {#deletion}

- **Dans l’application, partout, Android compris :** `Réglages → Profil → Supprimer le compte`, confirme, puis entre ton mot de passe. Le serveur supprime tes sessions, tes clés publiques, tes étiquettes de blocage, ton compte, ta photo de profil et ta bannière, et déconnecte tous tes appareils. L’application efface ensuite ses données locales.
- **Seulement sur cet appareil :** `Réglages → Effacer les données locales` retire le coffre local et l’historique, et laisse ton compte tel quel.
- **Messages et salons :** supprimer un message le retire avec sa pièce jointe. Les propriétaires d’un salon peuvent le supprimer en entier, et un salon peut être réglé pour retirer tes messages quand tu le quittes.
- **Par mail :** écris à [contact@qxch.at](mailto:contact@qxch.at) pour les comptes de `qxch.at`, avec ton nom d’utilisateur. Nous te demanderons de prouver que le compte est à toi avant de supprimer quoi que ce soit. Pour un compte sur un autre serveur, contacte la personne qui le tient.
- **En combien de temps :** la suppression dans l’application est immédiate. Les messages en mémoire sur le serveur disparaissent au plus tard au prochain redémarrage. Les sauvegardes de la personne qui tient le serveur, s’il y en a, expirent à leur propre rythme. Une fois ton compte supprimé, tes mots de récupération ne marchent plus.

## 11. Comment nous les protégeons {#security}

- **En transit :** HTTPS et WebSockets sécurisés en production, avec le chiffrement de bout en bout par-dessus. Les identifiants TURN ne sont jamais écrits dans les journaux.
- **Au repos :** les mots de passe et les mots de récupération sous forme d’empreintes Argon2id, les jetons de session sous forme d’empreintes SHA-256, aucun secret gardé en clair, et les métadonnées retirées des images envoyées.
- **Contre les abus :** des limites de débit, des jetons de quota, une épreuve de temps et un CAPTCHA, des vérifications de connexion qui ne révèlent pas si un nom existe, et des aperçus de liens qu’on ne peut pas diriger vers des adresses internes.
- **Ce qu’aucun logiciel ne peut faire :** protéger un appareil déverrouillé dans les mains de quelqu’un d’autre, ou cacher les métadonnées à un serveur modifié exprès. Verrouille tes appareils, active le verrouillage de l’application, vérifie la signature des téléchargements, et tiens ton propre serveur pour garder le plus de contrôle.

## 12. Les enfants {#children}

QxChat est une messagerie générale et ne s’adresse pas aux enfants de moins de 13 ans, ou de moins de 16 ans là où la loi locale fixe cet âge. Nous ne collectons pas sciemment de données sur les enfants. Si tu penses qu’un enfant nous a donné des données, écris à [contact@qxch.at](mailto:contact@qxch.at) et à la personne qui tient son serveur, et nous les supprimerons.

## 13. Où vivent tes données {#transfers}

Il n’y a pas de nuage central de QxChat. Tes données sont là où est hébergé le serveur que tu as choisi, avec ses fichiers et son relais TURN. Tiens ton propre serveur pour choisir le pays. Un appel peut passer par un relais TURN d’une autre région quand la connexion directe échoue, et les aperçus de liens font visiter le site par le serveur. Pour les personnes de l’EEE et du Royaume-Uni, les transferts reposent sur le chiffrement, sur le peu de données collectées, et sur les garanties propres de la personne qui tient le serveur, quand elles s’appliquent.

## 14. Tes droits {#rights}

- **Voir tes données :** l’application montre ton profil et tes réglages ; le serveur renvoie ton profil gardé à `GET /api/auth/me`.
- **Les corriger :** change ton profil et ton statut dans l’application, et ton nom d’utilisateur une fois par semaine.
- **Supprimer, limiter, t’opposer ou prendre une copie :** supprime ton compte, tes messages et tes salons (section 10), désactive les fonctions facultatives, et demande une limitation à la personne qui tient ton serveur. Il n’y a pas encore d’export automatique : demande-lui, ou à [contact@qxch.at](mailto:contact@qxch.at) pour `qxch.at`.
- Commence par la personne qui tient ton serveur, puisque c’est elle qui a ton compte. Tu peux aussi te plaindre à ton autorité de protection des données, comme une autorité nationale dans l’Union européenne ou l’ICO au Royaume-Uni, ou signaler la version Play de l’application à Google Play.

## 15. Changements de cette politique {#changes}

Chaque changement est public dans nos dépôts ([lqxp/lqxp](https://github.com/lqxp/lqxp), [lqxp/client](https://github.com/lqxp/client), [lqxp/site](https://github.com/lqxp/site)). Les changements importants sont cités dans les notes de version et déplacent la date d’effet en haut de cette page. Utiliser QxChat après cette date veut dire que tu acceptes la nouvelle version. Les anciennes versions restent dans l’historique git.

## 16. Contact {#contact}

- **Questions de confidentialité et demandes sur les données de qxch.at :** [contact@qxch.at](mailto:contact@qxch.at).
- **Problèmes de sécurité :** [contact@qxch.at](mailto:contact@qxch.at), voir [/.well-known/security.txt](/.well-known/security.txt). N’écris jamais de secrets ni de mots de récupération sur Discord ou GitHub.
- **Tout le reste :** [Discord](https://discord.wf/qxchat) ou [GitHub](https://github.com/lqxp).
