Un script fait toute l’installation, et tu peux le relancer sans rien perdre. Avant d’ouvrir ton serveur, mets ses clés à l’abri : sans elles, rien ne se répare.

## Installer {#install}

Dans le dépôt du serveur :

```sh
cd deploy/production
sudo ./install.sh --domain chat.example.org --email toi@example.org \
  --web-release /chemin/qxchat-web-1.2.3.tar \
  --web-public-key '<clé publique minisign>' \
  --web-slh-public-key '<clé publique SLH-DSA>'
```

Le script vérifie la machine, construit le programme, crée les clés avec `qxp setup`, obtient le certificat, démarre et contrôle le tout. À la fin, il affiche où se trouvent la clé d’administration et la clé des sauvegardes.

Ouvre alors `https://chat.example.org` : la page de QxChat s’affiche.

## Mettre les clés à l’abri {#keys}

Copie-les tout de suite sur un support chiffré, hors de la machine :

| Chemin, dans `deploy/production` | Sans lui |
|---|---|
| `data/planes/keys` | toutes les applications refusent le serveur ; rien ne les remplace |
| `data/operator/db-backup.key` | tes sauvegardes sont illisibles |
| `data/operator/admin.key` | tu ne peux plus créer d’invitations |

Efface ensuite `db-backup.key` du serveur : il n’en a pas besoin pour sauvegarder.

## Vérifier {#doctor}

```sh
./doctor.sh
```

La commande contrôle les réglages, les clés, la base, le disque, les ports, le certificat et l’heure. Pour chaque problème, elle donne le remède. `qxp doctor --report` écrit un rapport sans clé, sans mot de passe et sans adresse, à montrer si tu demandes de l’aide.

## Sauvegarder {#backup}

```sh
docker compose exec -T qxp qxp backup \
  --config /etc/qxp/planes.toml --out-dir /app/backups
```

Un fichier chiffré et signé apparaît dans `data/backups`. Copie-le ailleurs, ou ajoute `--copy-to` et un second dossier. Les fichiers de plus de 30 jours sont effacés. Rien n’est automatique : [prévois-le chaque jour](/wiki/keep-it-running).

## Restaurer {#restore}

Arrête d’abord le service, puis donne la clé des sauvegardes :

```sh
docker compose stop nginx qxp
docker compose run --rm --no-deps -T qxp qxp restore \
  --config /etc/qxp/planes.toml --from /app/backups --yes \
  < /chemin/vers/db-backup.key
docker compose up -d
```

La commande contrôle toute la sauvegarde avant de toucher à la base. Les trois parties reviennent ensemble, ou aucune. Une copie chiffrée de la base remplacée va dans `before-restore`, à côté de la sauvegarde.

Ce qui est arrivé après la sauvegarde est perdu. Les applications peuvent signaler que le journal est revenu en arrière : c’est vrai, préviens tes utilisateurs.

## Mettre à jour le serveur {#upgrade}

Avec le programme `qxp` sur la machine et une version signée du serveur :

```sh
qxp upgrade --compose . --release qxp-1.3.0-amd64.oci.tar \
  --minisign-key '<clé>' --slh-key '<clé>'
```

La commande vérifie les deux signatures, refuse une version plus ancienne, sauvegarde, remplace le programme et contrôle son état. Si le contrôle échoue, elle remet l’ancienne version. Après une coupure, relance la même commande.

## Mettre à jour la page web {#web}

```sh
docker compose run --rm --no-deps -v /chemin/version:/release:ro qxp \
  qxp web install /release/qxchat-web-1.2.4.tar
```

Écris ensuite `version = "1.2.4"` dans la partie `[web]` de `data/web/config.custom.toml`, puis :

```sh
docker compose restart qxp
curl -s https://chat.example.org/app/.well-known/qxchat-web.json
docker compose exec -T qxp qxp log-release --config /etc/qxp/planes.toml \
  --version 1.2.4 --manifest-sha256 <manifestSha256> --slh-key-id <numéro de la clé>
```

La dernière commande inscrit la version dans [le journal public](/wiki/public-log). Sans elle, la page affiche un avertissement.

## Changer de machine {#migrate}

Arrête l’ancien serveur avant de démarrer le nouveau. Deux serveurs avec les mêmes clés signeraient deux journaux différents, et les applications les refuseraient.

Sur l’ancienne machine :

```sh
docker compose stop nginx qxp
docker compose run --rm --no-deps -T qxp \
  qxp migrate export --config /etc/qxp/planes.toml --out /app/backups/move
docker compose down && mv compose.yml compose.moved.yml
```

Copie `data/backups/move` au même endroit sur la nouvelle machine, installée pour le même domaine. Puis, sur celle-ci :

```sh
docker compose stop nginx qxp
docker compose run --rm --no-deps -T -v ./data/planes:/import:z qxp \
  qxp migrate import --config /etc/qxp/planes.toml --from /app/backups/move \
  --key-dir /import/keys --witness-dir /import/witness --replace --yes \
  < /chemin/vers/db-backup.key
./bootstrap.sh
docker compose up -d
```

Si l’importation s’arrête en affichant une valeur pour `vitrine_log_key`, écris-la dans `data/planes/planes.toml` et recommence. Finis par `./doctor.sh`.

## Le menu {#menu}

`qxp` seul ouvre un menu avec ces mêmes actions, en français, anglais, espagnol, russe et polonais. `qxp --plain` donne une simple liste numérotée.
