QxChat 2.0 will be free software under the AGPL-3.0 licence. Each published release is signed and written in a public log, and the programs refuse one whose signature is false.

## The code {#source}

| Repository | Content |
|---|---|
| [lqxp](https://github.com/lqxp/lqxp) | the server, the core of the protocol, the `qxp` command, in Rust |
| [client](https://github.com/lqxp/client) | the web page, in TypeScript with Vue |
| [app](https://github.com/lqxp/app) | the Android and desktop apps, in Kotlin |
| [site](https://github.com/lqxp/site) | this site |

With this licence, anyone can read the code, install it, change it and carry on without us. Whoever runs a changed version for other people must offer them its code, so it stays readable elsewhere too.

In the code of 2.0, `crates/qxp-core` encrypts and `crates/qxp-planes` holds the Guichet, the Poste and the Vitrine. The `migrations` files show every table of the database.

The `formal` folder holds models of the protocol for ProVerif and Tamarin, two tools that search for attacks by computation. They cover the protocol as it is modelled, not every line of the program.

## The apps {#apps}

Before it installs an update, the app checks:

1. the index of releases, signed with SLH-DSA by a publishing key;
2. that key, itself signed by a root key kept offline and written in the app;
3. that the release is in [the public log](/wiki/public-log), with the witness signatures it requires;
4. the SHA-512 fingerprint of the file.

So stealing the machine that publishes is not enough to make a new root key, and a release cannot be served to one person alone without leaving a trace.

## Build the same app again {#reproducible}

The code of the apps holds `scripts/reproducible-check.sh`. It builds the library, the Android app and the Debian package twice, then compares the files. A single different byte makes the check fail.

## The web page {#web}

The server only agrees to serve an archive that carries two signatures: minisign and SLH-DSA-SHA2-128s. It checks them again at each start, with the fingerprint of every file.

To see what a server says it serves:

```sh
curl -s https://chat.example.org/app/.well-known/qxchat-web.json
```

| Field | Meaning |
|---|---|
| `version` | the number of the release |
| `manifestSha256` | the fingerprint of the list of files |
| `archiveSha256` | the fingerprint of the archive |
| `source` | `release` for a signed release |

The page compares these values with the public log and shows a warning if the release is not there.

> These checks are made by a page that the server itself sends. A dishonest operator could send one that checks nothing. The installed app does not have this weakness.

## What remains to be done {#audit}

No outside team has checked QxChat 2.0 yet. If you find a flaw, [tell us](/security/report).
