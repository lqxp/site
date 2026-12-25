The server is one program, `qxp`, cut into three parts: the Guichet knows the accounts, the Poste carries the envelopes, the Vitrine shows what must be public. None of the three holds what it takes to read a message.

The names are French: a *guichet* is a counter, *la poste* is the mail, a *vitrine* is a shop window.

## What each part does {#parts}

| Part | Its work | What it knows | What it does not see |
|---|---|---|---|
| **Guichet** | sign-up, login, [tokens](/wiki/tokens) | the accounts, without the login in clear | envelopes, chats |
| **Poste** | [envelopes](/wiki/envelope), files, backups | labels and encrypted blocks | accounts, sessions, groups |
| **Vitrine** | [public log](/wiki/public-log) | public keys, fingerprints | everything else |

During a call, two more pieces work and write nothing in the database: the **Studio** puts the devices in touch, the **Pons** relays sound and picture. See [calls](/wiki/calls).

## Why keep them apart {#why}

Knowing who has an account is necessary to open a session. Knowing where to file an envelope is necessary to deliver it. Together, the two would tell who writes and when. So the Poste receives a token that proves “this device may make one deposit”, and nothing else.

## How the separation holds {#how}

- Each part has its own module, its own keys and its own account in the PostgreSQL database.
- Each account can only reach its own space. Each part checks this when it starts: if its account can read another’s space, it refuses to start.
- Devices open a different connection to each one, with no TLS session carried over between them.

> The separation is made inside one program, on one machine. It limits mistakes and what a copied database reveals. It does not stop an operator who modifies the program.

## The path of a connection {#connection}

| Layer | Protection |
|---|---|
| TLS 1.3, as far as nginx | X25519 and ML-KEM-768 together |
| Noise, as far as the part addressed | X25519 and ML-KEM-768 together, with the server’s key known in advance |
| Content, as far as your friend | MLS, then the envelope |

The Noise channel protects requests to the Guichet and deposits at the Poste. Receiving goes through TLS alone: what travels there is already encrypted, and the Poste signs what it sends.

## The code {#code}

The server and the core of the protocol are written in Rust. The same core encrypts in the apps and, compiled to WebAssembly, in the browser.
