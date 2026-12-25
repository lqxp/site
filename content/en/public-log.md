The server must publish certain keys and fingerprints in a log that everyone can read. A line can be added; changing or removing one shows.

## What it is for {#why}

A dishonest server could give a false key to one person alone. If every key must be in a single log, it has to show the false one to everyone, or show two different logs. The app looks for both signs.

## What it holds {#content}

| Line | What it lets you check |
|---|---|
| keys of the [tokens](/wiki/tokens) | everyone has the same ones, one per use and per day |
| keys of the server and signed configuration | nobody receives other settings |
| releases of the web page and the apps | the version you run is public |
| state of the contact keys | your friend’s key is the one they published |
| fingerprints of backups | the server does not hand you back an old backup |
| fingerprint of the admin log | that history does not change silently |

Contact keys are there as fingerprints, under a label that only the two sides of the chat can compute. Whoever reads the log finds no name and no list of friends.

## How it is protected {#how}

- It is a Merkle tree (RFC 9162). Its head, a fingerprint of 32 bytes, depends on every line.
- The server signs this head with SLH-DSA-SHA2-128s.
- The app keeps the last head it saw and asks for the proof that the new one extends it.
- Apps also exchange heads inside their encrypted messages. Two friends who were shown two logs would notice.

## Witnesses {#witnesses}

A witness is a program run by somebody other than the operator. It signs a head only if that head extends the one before.

| Independent witnesses | What this brings |
|---|---|
| none, at the start | the server is its only witness, which does not protect against its operator |
| 4, with 3 signatures required: advised | one witness down blocks nothing, one accomplice is not enough |

To become a witness of a server:

```sh
qxp witness start --dir witness \
  --vitrine-url https://chat.example.org --log-key <key of the log>
```

The command creates a key, prints its public part for you to give to the operator, then watches the log. When the server also logs releases of apps, add `--release-root` and their public key.

## What it does not do {#limits}

The log makes cheating visible, it does not prevent it. It says nothing about a server that watches connections. It does not replace [the eight words](/wiki/check-a-friend).
