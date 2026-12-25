One script does the whole installation, and you can run it again without losing anything. Before you open your server, put its keys somewhere safe: nothing can be repaired without them.

## Install {#install}

In the server’s repository:

```sh
cd deploy/production
sudo ./install.sh --domain chat.example.org --email you@example.org \
  --web-release /path/qxchat-web-1.2.3.tar \
  --web-public-key '<minisign public key>' \
  --web-slh-public-key '<SLH-DSA public key>'
```

The script checks the machine, builds the program, creates the keys with `qxp setup`, gets the certificate, starts everything and tests it. At the end it prints where the admin key and the backup key are.

Now open `https://chat.example.org`: QxChat’s page appears.

## Put the keys somewhere safe {#keys}

Copy them at once to an encrypted medium, away from the machine:

| Path, in `deploy/production` | Without it |
|---|---|
| `data/planes/keys` | every app refuses the server; nothing replaces them |
| `data/operator/db-backup.key` | your backups cannot be read |
| `data/operator/admin.key` | you can no longer make invitations |

Then delete `db-backup.key` from the server: it does not need it to make backups.

## Check {#doctor}

```sh
./doctor.sh
```

The command checks the settings, the keys, the database, the disk, the ports, the certificate and the clock. For each problem it gives the fix. `qxp doctor --report` writes a report with no key, no password and no address, which you can show when you ask for help.

## Back up {#backup}

```sh
docker compose exec -T qxp qxp backup \
  --config /etc/qxp/planes.toml --out-dir /app/backups
```

An encrypted, signed file appears in `data/backups`. Copy it elsewhere, or add `--copy-to` and a second folder. Files older than 30 days are deleted. Nothing is automatic: [plan it every day](/wiki/keep-it-running).

## Restore {#restore}

Stop the service first, then give the backup key:

```sh
docker compose stop nginx qxp
docker compose run --rm --no-deps -T qxp qxp restore \
  --config /etc/qxp/planes.toml --from /app/backups --yes \
  < /path/to/db-backup.key
docker compose up -d
```

The command checks the whole backup before it touches the database. The three parts come back together, or not at all. An encrypted copy of the database it replaces goes to `before-restore`, next to the backup.

Whatever came after the backup is lost. The apps may report that the log went backwards: that is true, so tell your users.

## Update the server {#upgrade}

With the `qxp` program on the machine and a signed release of the server:

```sh
qxp upgrade --compose . --release qxp-1.3.0-amd64.oci.tar \
  --minisign-key '<key>' --slh-key '<key>'
```

The command checks both signatures, refuses an older version, makes a backup, replaces the program and tests it. If the test fails, it puts the old version back. After an interruption, run the same command again.

## Update the web page {#web}

```sh
docker compose run --rm --no-deps -v /path/to/release:/release:ro qxp \
  qxp web install /release/qxchat-web-1.2.4.tar
```

Then write `version = "1.2.4"` in the `[web]` part of `data/web/config.custom.toml`, and:

```sh
docker compose restart qxp
curl -s https://chat.example.org/app/.well-known/qxchat-web.json
docker compose exec -T qxp qxp log-release --config /etc/qxp/planes.toml \
  --version 1.2.4 --manifest-sha256 <manifestSha256> --slh-key-id <key id>
```

The last command writes the release in [the public log](/wiki/public-log). Without it, the page shows a warning.

## Move to another machine {#migrate}

Stop the old server before you start the new one. Two servers with the same keys would sign two different logs, and the apps would refuse them.

On the old machine:

```sh
docker compose stop nginx qxp
docker compose run --rm --no-deps -T qxp \
  qxp migrate export --config /etc/qxp/planes.toml --out /app/backups/move
docker compose down && mv compose.yml compose.moved.yml
```

Copy `data/backups/move` to the same place on the new machine, installed for the same domain. Then, on that one:

```sh
docker compose stop nginx qxp
docker compose run --rm --no-deps -T -v ./data/planes:/import:z qxp \
  qxp migrate import --config /etc/qxp/planes.toml --from /app/backups/move \
  --key-dir /import/keys --witness-dir /import/witness --replace --yes \
  < /path/to/db-backup.key
./bootstrap.sh
docker compose up -d
```

If the import stops and prints a value for `vitrine_log_key`, write it in `data/planes/planes.toml` and start again. End with `./doctor.sh`.

## The menu {#menu}

`qxp` alone opens a menu with these same actions, in English, French, Spanish, Russian and Polish. `qxp --plain` gives a simple numbered list.
