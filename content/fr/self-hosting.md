> Cette page décrit la première version, qui n’est plus en ligne. Elle est en cours de réécriture pour QxChat 2.0.

Le serveur QxChat, `qxprotocol`, est un seul programme Rust, réglé par un seul fichier TOML. Il garde les comptes dans SQLite par défaut, ou dans PostgreSQL, et sert lui-même le client web : les gens que tu invites n’ont besoin que de ton adresse.

## Ce qu’il te faut {#what-you-need}

- Rust 1.88 ou plus récent, `git` et `bun`.
- Un dossier `QXP_ROOT` où écrire, avec un accès sortant à GitHub et au registre de Bun (le serveur fabrique le client web au démarrage).
- Un nom de domaine et un certificat TLS si d’autres doivent se connecter. Un serveur TURN si tu veux que les appels passent sur les réseaux stricts.

## Démarrer {#quick-start}

```sh
git clone https://github.com/lqxp/lqxp
cd lqxp
cp files/config.example.toml files/config.custom.toml
$EDITOR files/config.custom.toml
cargo run --release
```

Le serveur écoute sur le port 4560. Ouvre `http://localhost:4560/app/`.

Au tout premier démarrage, avec une base vide, le serveur refuse exprès de démarrer. Ajoute `createIfMissing = true` sous `[database]`, démarre une fois, puis retire la ligne.

## Avec Docker {#with-docker}

```sh
docker compose up -d --build
```

Le fichier compose monte `files/config.custom.toml` en lecture seule, avec la base SQLite et `files/database.json`.

## Le fichier de réglages {#the-config-file}

| Section | Ce qu’elle règle |
| --- | --- |
| `[api]` | Le domaine public, les ports, les points d’entrée |
| `[web]` | D’où vient le client web : une version signée, ou une fabrication depuis le dépôt du client |
| `[network]` | Le dossier des envois, le dossier public, le client web intégré |
| `[rtc]` | Les serveurs TURN, le mode relais seul, et si les appels sont ouverts |
| `[database]` | Le chemin SQLite ou l’adresse PostgreSQL, `createIfMissing` |
| `[security]` | Le CAPTCHA, la difficulté de l’épreuve de temps, Privacy Pass, les seuils d’abus |

## Relier les applications à ton serveur {#pointing-the-apps-at-your-server}

Les applications d’ordinateur et de téléphone lisent `QXP_SERVER_ORIGIN`, `QXP_API_BASE_URL` et `QXP_WS_URL`, ainsi que `QXP_TURN_URLS`, `QXP_TURN_USERNAME`, `QXP_TURN_CREDENTIAL` et `QXP_CALLS_ENABLED` pour les appels. Voir le [dépôt des applications](https://github.com/lqxp/app).

## Mettre à jour {#updating}

Sans Docker, `./update.sh` récupère le code, le refabrique et redémarre avec PM2. Avec Docker, récupère le code et relance `docker compose up -d --build`.

Les messages des salons ne vivent qu’en mémoire : un redémarrage les efface du serveur. Les comptes, les salons et les réglages sont gardés dans la base.
