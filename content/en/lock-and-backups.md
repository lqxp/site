The lock protects the messages stored on your device. The backup brings back your account and your contacts if you lose everything, but never your messages.

## The lock {#lock}

| | Browser | Android |
|---|---|---|
| Open with | a passphrase, then also a passkey | a passphrase, a fingerprint, a face or the screen lock |
| Data is encrypted with | AES-256-GCM | XChaCha20-Poly1305 |
| The key comes from | the passphrase, through Argon2id | the passphrase, through Argon2id, or Android’s key store |

- The **passphrase** has at least 12 characters and must not be guessable. It never leaves the device. Nobody can find it again for you.
- **Without one**, the account opens by itself in this browser. Whoever opens the browser reads your messages.
- The **automatic lock** can be set to 1, 5, 15 or 60 minutes.
- **Erasing** after 5, 10 or 20 wrong tries is optional. The app does the counting: it does not stop somebody who copied the disk. Against them, only the quality of the passphrase counts.

A lock does not protect a device that is already open.

## The account backup {#backup}

The app sends it to the server by itself: at most six hours after a change, and at least every 30 days. It is encrypted with XChaCha20-Poly1305, with a key made from your 24 words. The server keeps a block that it cannot open and that is tied to no account in its database.

| Inside | Not inside |
|---|---|
| your name, your profile and your picture | your messages |
| your contacts, and whether they are verified | your files |
| the people you blocked | the keys of your devices |
| your settings and the identity key of your account | the keys of your chats |

A backup that no device renews any more is deleted after 180 days.

## Get your account back {#restore}

1. Choose “Forgot password” on the login page.
2. Give your login and your 24 words, then a new password.
3. Your contacts come back. Your device has a new key: your friends see that it changed and should [check you again](/wiki/check-a-friend#changed).

If a chat does not come back, exchange a new invitation.

> Logging out erases the messages on this device. Your 24 words do not bring them back.

To keep your messages, keep at least two [linked devices](/wiki/devices).
