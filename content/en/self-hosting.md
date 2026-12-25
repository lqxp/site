You need a small Linux machine, a domain name and the signed release of QxChat’s web page. Everything runs on that machine: a front, one program and one database.

> During the alpha, ask for the server’s repository, the signed archive and its public keys on [Discord](https://discord.wf/qxchat). No release can be downloaded freely yet.

## The machine {#machine}

| | Minimum |
|---|---|
| System | Debian 13, Ubuntu 22.04 or later, or Fedora, freshly installed |
| Processor | 2 cores |
| Memory | 4 GB |
| Free disk | 5 GiB |
| Access | administrator (root) |
| Containers | Docker with Compose v2, or rootless Podman 5 |

The install script offers to install Docker if it is missing.

## The name and the ports {#name}

- A domain name, for example `chat.example.org`, that already points at the machine.
- Ports 80 and 443 open. No other QxChat port should be open.

## The files {#files}

| File | Role |
|---|---|
| the server’s repository | holds `deploy/production` and its scripts |
| `qxchat-web-<version>.tar` | the web page |
| `.minisig` and `.slhsig` | its two signatures |
| two public keys | one per signature; without them nothing is installed |

## What gets installed {#pieces}

| Piece | Role |
|---|---|
| nginx | receives the encrypted connections, the only piece the internet sees |
| `qxp` | QxChat’s program: web page, [Guichet, Poste and Vitrine](/wiki/big-picture) |
| PostgreSQL | one database, with a separate space and account for each part |

## Calls {#calls}

The installation does not set up the relay for calls. Without it, a call rings but carries no sound and no picture. Messages, files and voice messages work.

Next: [install](/wiki/install).
