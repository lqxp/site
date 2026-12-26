QxChat 2.0 sera un logiciel libre, sous licence AGPL-3.0. Chaque version publiée est signée et inscrite dans un journal public, et les programmes refusent celle dont la signature est fausse.

## Le code {#source}

| Dépôt | Contenu |
|---|---|
| [lqxp](https://github.com/lqxp/lqxp) | le serveur, le cœur du protocole, la commande `qxp`, en Rust |
| [client](https://github.com/lqxp/client) | la page web, en TypeScript avec Vue |
| [app](https://github.com/lqxp/app) | les applications Android et ordinateur, en Kotlin |
| [site](https://github.com/lqxp/site) | ce site |

Avec cette licence, chacun peut lire le code, l’installer, le changer et continuer sans nous. Qui fait tourner une version modifiée pour d’autres doit leur en proposer le code : il reste donc lisible, même ailleurs que chez nous.

Dans le code de la 2.0, `crates/qxp-core` chiffre et `crates/qxp-planes` contient le Guichet, la Poste et la Vitrine. Les fichiers `migrations` montrent chaque table de la base.

Le dossier `formal` contient des modèles du protocole pour ProVerif et Tamarin, deux outils qui cherchent des attaques par le calcul. Ils portent sur le protocole tel qu’il est modélisé, pas sur chaque ligne du programme.

## Les applications {#apps}

Avant d’installer une mise à jour, l’application contrôle :

1. l’index des versions, signé avec SLH-DSA par une clé de publication ;
2. cette clé, elle-même signée par une clé racine gardée hors ligne et inscrite dans l’application ;
3. la présence de la version dans [le journal public](/wiki/public-log), avec les signatures de témoins exigées ;
4. l’empreinte SHA-512 du fichier.

Un vol de la machine qui publie ne suffit donc pas à créer une nouvelle clé racine, et une version ne peut pas être servie à une seule personne sans laisser de trace.

## Refaire la même application {#reproducible}

Le code des applications contient `scripts/reproducible-check.sh`. Il construit deux fois la bibliothèque, l’application Android et le paquet Debian, puis compare les fichiers. Un seul octet différent fait échouer le contrôle.

## La page web {#web}

Le serveur n’accepte de servir qu’une archive portant deux signatures : minisign et SLH-DSA-SHA2-128s. Il les contrôle de nouveau à chaque démarrage, avec l’empreinte de chaque fichier.

Pour voir ce qu’un serveur dit servir :

```sh
curl -s https://chat.example.org/app/.well-known/qxchat-web.json
```

| Champ | Sens |
|---|---|
| `version` | le numéro de la version |
| `manifestSha256` | l’empreinte de la liste des fichiers |
| `archiveSha256` | l’empreinte de l’archive |
| `source` | `release` pour une version signée |

La page compare ces valeurs avec le journal public et affiche un avertissement si la version n’y est pas.

> Ces contrôles sont faits par une page que le serveur envoie lui-même. Un opérateur malhonnête pourrait en envoyer une qui ne contrôle rien. L’application installée n’a pas cette faiblesse.

## Ce qui reste à faire {#audit}

Aucune équipe extérieure n’a encore vérifié QxChat 2.0. Si tu trouves une faille, [dis-le-nous](/security/report).
