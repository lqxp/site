Si tu as trouvé un problème de sécurité dans QxChat, merci. Cette page explique comment nous le dire, ce que nous ferons de ton signalement, et ce que nous demandons en retour. Elle suit les mêmes règles que la plupart des projets libres et correspond à notre [security.txt](/.well-known/security.txt).

## Signaler une faille {#report-a-vulnerability}

Écris à **[contact@qxch.at](mailto:contact@qxch.at)** avec « Security » dans l’objet. En français ou en anglais.

Merci de ne pas ouvrir de ticket public sur GitHub, de ne pas écrire sur Discord et de ne rien publier avant la correction. Un signalement public met tout le monde en danger jusqu’à ce qu’elle sorte.

Un signalement utile contient :

- ce qui est touché : le serveur (`lqxp/lqxp`), une application (Android, Windows, Linux, web), ce site, ou le serveur public `qxch.at` ;
- la version ou le commit essayé ;
- les étapes pour reproduire, ou une démonstration ;
- ce qu’un attaquant pourrait en faire, d’après toi ;
- comment tu veux être cité, si tu le veux.

## Ce qui se passe ensuite {#what-happens-next}

- Nous confirmons la réception, en général en quelques jours.
- Nous vérifions, nous reproduisons, et nous te disons si nous y voyons une faille.
- Nous travaillons à une correction et te tenons au courant.
- Une fois la correction publiée, nous publions une note qui décrit le problème et te cite, sauf si tu préfères ne pas être nommé.

QxChat est fait par des bénévoles. Nous faisons de notre mieux pour répondre vite, mais nous ne pouvons pas promettre de délai fixe. Nous te demandons de nous laisser un temps raisonnable pour corriger avant de publier, normalement jusqu’à 90 jours après ton signalement. S’il en faut plus, nous te dirons pourquoi et choisirons une date avec toi.

## Ce qui nous concerne {#in-scope}

- Le serveur : [github.com/lqxp/lqxp](https://github.com/lqxp/lqxp).
- Les applications Android, Windows et Linux : [github.com/lqxp/app](https://github.com/lqxp/app).
- La page web : [github.com/lqxp/client](https://github.com/lqxp/client).
- Le serveur public `qxch.at`, quand il est en ligne.
- Ce site : [github.com/lqxp/site](https://github.com/lqxp/site).

Ce qui nous intéresse le plus : lire ou changer des messages auxquels on ne devrait pas avoir accès, prendre un compte, contourner à grande échelle les limites de débit, faire fuir des données que la [politique de confidentialité](/privacy) dit ne jamais garder, et tout ce qui exécute du code sur un serveur ou un appareil.

## Ce qui ne nous concerne pas {#out-of-scope}

- Les attaques qui demandent un accès physique à un appareil déverrouillé, ou un appareil déjà infecté.
- Le déni de service par simple volume de trafic, et les tests de charge contre `qxch.at`.
- La manipulation, l’hameçonnage, ou les attaques contre les personnes qui tiennent le projet.
- Les rapports d’outils automatiques sans effet démontré.
- Les en-têtes de sécurité ou bonnes pratiques manquants sans attaque réelle.
- Les serveurs tenus par d’autres. Écris à la personne qui les tient.
- Les limites connues que nous décrivons déjà, sur la [page sécurité](/security).

## Ta protection {#safe-harbour}

Nous n’engagerons aucune action en justice contre toi, et ne demanderons à personne de le faire, pour des recherches qui respectent ces règles :

- tu n’utilises que des comptes à toi, ou dont les propriétaires sont d’accord ;
- tu n’accèdes pas aux données d’autres personnes, ne les gardes pas et ne les partages pas au-delà du minimum nécessaire pour montrer le problème, et tu les effaces ensuite ;
- tu ne dégrades pas le service pour les autres ;
- tu nous laisses un temps raisonnable pour corriger avant d’en parler à quelqu’un d’autre.

Dans le doute, écris-nous avant d’essayer. Une recherche faite de bonne foi qui dépasse un peu ces règles par accident sera traitée comme telle.

## Récompenses {#rewards}

QxChat n’a pas de budget pour payer les failles. Ce que nous pouvons offrir : nos remerciements, ton nom dans les notes de version et dans l’avis public, et une mention sur le Discord ou le GitHub du projet si tu le souhaites.

## Essayer chez toi {#run-your-own-tests}

Le moyen le plus rapide d’essayer sans risque pour les autres est de lancer ton propre serveur. La page [Installer ton serveur](/wiki/self-hosting) explique comment. Le [manuel](/wiki) dit comment QxChat fonctionne.
