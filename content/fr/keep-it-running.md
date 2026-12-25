Prévois une sauvegarde et un contrôle chaque jour. Le reste se fait à la demande : une mise à jour, une panne, une date fausse.

## Chaque jour {#daily}

Avec `sudo crontab -e`, en adaptant le chemin :

```
15 3 * * * cd /root/qxchat/deploy/production && docker compose exec -T qxp qxp backup --config /etc/qxp/planes.toml --out-dir /app/backups --copy-to /mnt/offsite
45 3 * * * cd /root/qxchat/deploy/production && docker compose exec -T qxp qxp doctor --config /etc/qxp/planes.toml --alert-state-dir /var/lib/qxp/alerts
```

`/mnt/offsite` doit être un autre disque, visible depuis le conteneur. Sans lui, retire `--copy-to` et copie `data/backups` toi-même.

## Recevoir les alertes dans QxChat {#alerts}

```sh
docker compose exec -T qxp qxp alert setup --config /etc/qxp/planes.toml \
  --state-dir /var/lib/qxp/alerts \
  --invite-base "https://chat.example.org/app/#/join?invite="
```

La commande affiche un lien. Ouvre-le dans ton application dans les sept jours. Ensuite, chaque contrôle raté arrive comme un message. Aucun e-mail n’est envoyé.

## En cas de panne {#problems}

| Ce que tu vois | Que faire |
|---|---|
| la page ne s’ouvre pas | `./doctor.sh`, puis `docker compose ps` : chaque service doit être « healthy » |
| le certificat a expiré | `./renew-tls.sh` ; vérifie que le port 80 est ouvert |
| le disque est plein | libère de la place : sous 1 Gio, le contrôle échoue ; sous 5 Gio, il avertit |
| une mise à jour s’est arrêtée | relance la même commande `qxp upgrade` |
| la base est perdue | [restaure](/wiki/install#restore) la dernière sauvegarde |

## Lire les journaux {#logs}

Par défaut, il n’y en a pas. Pour comprendre une panne, écris `QXP_LOG_DRIVER=journald` dans `.env`, puis `docker compose up -d`. Remets `none` quand tu as fini.

## Si la date a sauté {#date}

Une horloge fausse ferait effacer trop de choses. Après un saut de plus de 30 jours, le serveur n’efface plus rien selon la nouvelle date tant que tu ne l’as pas confirmée :

```sh
docker compose exec qxp qxp confirm-date --config /etc/qxp/planes.toml
```

La commande montre la date et ce qui serait effacé. Si la date est juste, recommence avec `--date AAAA-MM-JJ`. Si elle est fausse, corrige d’abord l’horloge : un effacement ne se rattrape pas.

## Une clé a fui {#leak}

Si les clés des jetons ont pu être copiées, remplace-les :

```sh
docker compose exec qxp qxp rotate-issuer-keys --config /etc/qxp/planes.toml
```

Les anciens jetons sont refusés en moins d’une minute. Les applications en demandent d’autres toutes seules.
