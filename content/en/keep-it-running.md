Plan one backup and one check every day. The rest is done when needed: an update, a failure, a wrong date.

## Every day {#daily}

With `sudo crontab -e`, using your own path:

```
15 3 * * * cd /root/qxchat/deploy/production && docker compose exec -T qxp qxp backup --config /etc/qxp/planes.toml --out-dir /app/backups --copy-to /mnt/offsite
45 3 * * * cd /root/qxchat/deploy/production && docker compose exec -T qxp qxp doctor --config /etc/qxp/planes.toml --alert-state-dir /var/lib/qxp/alerts
```

`/mnt/offsite` must be another disk that the container can see. Without one, remove `--copy-to` and copy `data/backups` yourself.

## Get alerts in QxChat {#alerts}

```sh
docker compose exec -T qxp qxp alert setup --config /etc/qxp/planes.toml \
  --state-dir /var/lib/qxp/alerts \
  --invite-base "https://chat.example.org/app/#/join?invite="
```

The command prints a link. Open it in your app within seven days. After that, each failed check arrives as a message. No e-mail is sent.

## When something fails {#problems}

| What you see | What to do |
|---|---|
| the page does not open | `./doctor.sh`, then `docker compose ps`: every service must be “healthy” |
| the certificate has expired | `./renew-tls.sh`; make sure port 80 is open |
| the disk is full | free some space: below 1 GiB the check fails, below 5 GiB it warns |
| an update stopped halfway | run the same `qxp upgrade` command again |
| the database is lost | [restore](/wiki/install#restore) the latest backup |

## Read the logs {#logs}

By default there are none. To understand a failure, write `QXP_LOG_DRIVER=journald` in `.env`, then `docker compose up -d`. Set it back to `none` when you have finished.

## If the date jumped {#date}

A wrong clock would delete too much. After a jump of more than 30 days, the server deletes nothing by the new date until you confirm it:

```sh
docker compose exec qxp qxp confirm-date --config /etc/qxp/planes.toml
```

The command shows the date and what would be deleted. If the date is right, run it again with `--date YYYY-MM-DD`. If it is wrong, fix the clock first: a deletion cannot be undone.

## A key has leaked {#leak}

If the token keys may have been copied, replace them:

```sh
docker compose exec qxp qxp rotate-issuer-keys --config /etc/qxp/planes.toml
```

Old tokens are refused within a minute. The apps ask for new ones by themselves.
