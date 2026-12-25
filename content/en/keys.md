The content of messages and calls is protected by two key exchanges joined together: X25519, proven over many years, and ML-KEM-768, designed to resist a quantum computer. Both would have to be broken to read a chat. A few functions around them remain classical; they are listed below.

<!-- scene: keys -->

## Why now {#why}

No quantum computer is powerful enough today. But somebody can record encrypted data now and wait. A private conversation must stay closed in twenty years.

ML-KEM is recent. If a flaw were found in it, X25519 would still protect against today’s computers. That is the reason to join them rather than choose.

## The algorithms {#algorithms}

| Use | Algorithm | Post-quantum |
|---|---|---|
| Keys of a chat | MLS with X-Wing: X25519 + ML-KEM-768 | yes |
| Content and envelopes | ChaCha20-Poly1305 | yes |
| Key derivation | HKDF, SHA-256 and SHA-384 | yes |
| Signature of a device | ML-DSA-44 | yes |
| Contact key, different in each chat | SLH-DSA-SHA2-128s | yes |
| State of the envelopes the Poste received | ML-DSA-65 | yes |
| Public log and published releases | SLH-DSA-SHA2-128s | yes |
| Channel to the server | TLS 1.3 and Noise, X25519 + ML-KEM-768 | yes |
| Calls | SFrame, AES-256-GCM, key taken from MLS | yes |
| Files | ChaCha20-Poly1305 as a stream (STREAM) | yes |
| Account backup | XChaCha20-Poly1305, key made from the 24 words | yes |
| Password and passphrase | Argon2id | does not apply |

The MLS suite is called `MLS_128_MLKEM768X25519_CHACHA20POLY1305_SHA384_MLDSA44`. SLH-DSA signatures are slow and large, but they rest on a hash function alone. They serve for the keys that last.

## The exceptions {#exceptions}

An attacker with a quantum computer could act on these points:

| Where | What remains classical | Consequence |
|---|---|---|
| [Tokens](/wiki/tokens) | blind RSA signature of 2,048 bits | false tokens, so abuse of the server |
| Account login | OPAQUE’s authentication | a live attack on the login |
| The site’s certificate | ECDSA P-384 or RSA of at least 3,072 bits | passing for the site, live |
| Calls, between the device and the relay | the browser’s DTLS-SRTP | seeing the outside of the packets; sound and picture stay encrypted by SFrame |

None of them gives the key of a chat.

## Where the keys are {#where}

| Key | Where | How long |
|---|---|---|
| of an epoch | on the devices in the chat | until it changes, then 24 hours at most for late messages |
| of a device | on that device alone | certificate of 90 days, renewed |
| of the 24 words | nowhere but with you | until you draw new ones |
| of the server | on the server; the apps know the public keys | as long as the server exists |

## What these choices do not prove {#limits}

Good algorithms do not guarantee a program without mistakes. The libraries come from public projects such as OpenMLS and RustCrypto. Putting them together is our work, and no outside team has checked it yet.
