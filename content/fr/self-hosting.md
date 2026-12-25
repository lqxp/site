Il te faut une petite machine Linux, un nom de domaine et la version signée de la page web de QxChat. Tout tourne sur cette machine : une façade, un programme et une base de données.

> Pendant l’alpha, le dépôt du serveur, l’archive signée et ses clés publiques se demandent sur [Discord](https://discord.wf/qxchat). Aucune version n’est encore en téléchargement libre.

## La machine {#machine}

| | Minimum |
|---|---|
| Système | Debian 13, Ubuntu 22.04 ou plus récent, ou Fedora, fraîchement installé |
| Processeur | 2 cœurs |
| Mémoire | 4 Go |
| Disque libre | 5 Gio |
| Accès | administrateur (root) |
| Conteneurs | Docker avec Compose v2, ou Podman 5 sans root |

Le script d’installation propose d’installer Docker s’il manque.

## Le nom et les ports {#name}

- Un nom de domaine, par exemple `chat.example.org`, qui pointe déjà vers la machine.
- Les ports 80 et 443 ouverts. Aucun autre port de QxChat ne doit être ouvert.

## Les fichiers {#files}

| Fichier | Rôle |
|---|---|
| le dépôt du serveur | contient `deploy/production` et ses scripts |
| `qxchat-web-<version>.tar` | la page web |
| `.minisig` et `.slhsig` | ses deux signatures |
| deux clés publiques | une par signature ; sans elles, rien ne s’installe |

## Ce qui est installé {#pieces}

| Pièce | Rôle |
|---|---|
| nginx | reçoit les connexions chiffrées, seule pièce visible d’internet |
| `qxp` | le programme de QxChat : page web, [Guichet, Poste et Vitrine](/wiki/big-picture) |
| PostgreSQL | une base, avec un espace et un compte séparés pour chaque partie |

## Les appels {#calls}

L’installation ne met pas en place le relais des appels. Sans lui, un appel sonne mais ne porte ni son ni image. Les messages, les fichiers et les messages vocaux marchent.

Ensuite : [installer](/wiki/install).
