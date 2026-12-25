Your device encrypts the message twice, then puts it in an envelope of 4,096 bytes, always the same size. The server keeps it for seven days at most and cannot open it.

<!-- scene: message -->

## The path {#path}

The server has three parts. Two of them serve here: the **Guichet** holds the accounts, the **Poste** carries the envelopes. [The parts of the server](/wiki/big-picture).

1. Ana writes to Léo. The text exists in clear only on her phone.
2. MLS encrypts and signs the text. The key comes from the chat and serves for this message alone.
3. The result is filled up with zeros, then sealed in an envelope of 4,096 bytes. An “ok” and a long message have the same size.
4. A token pays for the deposit. The Guichet signed it blind: it cannot recognise it later.
5. The Poste checks the token and files the envelope under a label that changes every hour. It sees no account, no group and no text.
6. Léo’s phone asks for labels, not for a name. It keeps the envelope whose code is its own and checks the proof signed by the Poste.
7. It opens the seal, decrypts, checks Ana’s signature and shows the text.

## Two encryptions, one inside the other {#layers}

The first is that of MLS, the group protocol described by RFC 9420. It encrypts the content and carries the ML-DSA-44 signature of the sending device. A chat between two people is a group of two.

The second is the envelope. An MLS message shows a group number and an epoch number, which is the state of the group’s keys. The envelope hides both. Its key is derived for one device, one epoch and one message number.

## The format of the envelope {#format}

| Field | Size | Role |
|---|---|---|
| Salt | 16 bytes | drawn at random, makes each key unique |
| Length | 2 bytes | encrypted, true size of the MLS message |
| MLS message | 4,062 bytes at most | encrypted |
| Zeros | the rest | encrypted, checked when opened |
| Seal | 16 bytes | Poly1305: any change makes opening fail |

The key is `HKDF(key of this deposit, salt)` and the cipher ChaCha20-Poly1305. The label is part of the seal: an envelope cannot be filed under another label.

A text is 1,024 bytes at most, so it always fits in one envelope.

## The label {#label}

The Poste files envelopes by label. A label is 32 bytes:

| Part | Size | Content |
|---|---|---|
| Hour | 16 bits | the number of the current hour |
| Class | 1 bit | up to 32 devices in the chat, or more |
| Bucket | 14 bits, 20 for large groups | computed with a key of the chat, new every hour |
| Random | the rest of the first 16 bytes | different for each envelope |
| Code | 16 bytes | an HMAC that only members can compute |

Your device asks for a bucket. Several chats can fall in the same one: it receives everything, checks the code and keeps only what is its own. From one hour to the next, nothing in the labels links two buckets.

## Sending {#sending}

- The deposit waits for a short random delay: 0.5 to 3 seconds, or 2 to 20 seconds with the Maximum profile.
- It travels in a Noise channel, inside TLS. Both key exchanges combine X25519 and ML-KEM-768.
- It carries a single-use [token](/wiki/tokens), with no account name.
- It has a random number, kept for 49 hours: if the network fails and the device tries again, the envelope is not filed twice.

## Arrival {#arrival}

The Poste adds each envelope to a Merkle tree, a list that can only grow. While messages arrive, it signs the state of the tree about every two seconds with ML-DSA-65.

The app shows nothing before it has checked two things:

1. the envelope is in a signed tree;
2. that tree extends the one it already knew.

Each message also carries a counter. If one is missing, the app sees the gap.

A receipt leaves in an envelope like any other. The “typing” sign is never stored: the Poste passes it on, then forgets it.

## What does not fit in an envelope {#objects}

A large group change travels as an encrypted object of 15,360 or 59,392 bytes. The message holds the object’s address and key.

A file, up to 100 MB, is cut into pieces of that size. Each piece is encrypted with ChaCha20-Poly1305 and checked as it arrives. The Poste learns the size of the file to within about 12%, and the number of recipients rounded to a power of two.

## What the server sees {#seen}

| It sees | It does not see |
|---|---|
| the internet address of the connection, unless you use Tor | the text, the picture, the name of the file |
| the buckets asked for, and the time | the account or group that asks |
| the number of envelopes | the kind of content: text, reaction or receipt |

Seeing an address is not keeping it. The server writes no internet address. Next to an envelope it notes the order of arrival and the day; the signed states let one work out the time roughly. That is a rule of our program: a modified server could note what passes through it.

Next: [groups](/wiki/groups), [algorithms](/wiki/keys), [what the server stores](/wiki/what-is-stored).
