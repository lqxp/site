During the alpha you need an invitation link. You then choose a login, a name and a password, and put 24 words in a safe place.

## The steps {#steps}

1. Open the invitation link. It serves for one account.
2. Choose your **login**: at least 2 characters. You log in with it, and nobody else sees it.
3. Choose the **name your friends see**. You can change it later.
4. Choose a **password** of at least 10 characters.
5. Add a picture, or skip this step.
6. Keep your **24 words**: download the file, or write the words down and type back the three you are asked for.

## The 24 words {#words}

They help when you have lost your password or all your devices. The app draws them at random on your device (256 bits, BIP-39 list) and never sends them to the server.

> Without them or your password, your account is lost. We cannot open it again.

- The file is called `qxchat-24-words.txt`. It holds the words in clear: whoever opens it can take your account.
- Keep it away from the device: a USB stick, a password manager, a sheet of paper.
- If you go through this step again, new words are drawn and the old file no longer works.

## Forgotten password {#forgotten}

On the login page, choose “Forgot password”. Give your login and your 24 words, then a new password. See also [what the words bring back](/wiki/lock-and-backups#restore).

## Change the password, delete the account {#change}

Changing the password logs out your other devices. Deleting the account erases its row on the server; messages your friends already received stay with them.

## What the server receives {#server}

- **The password** does not leave the device. The OPAQUE protocol proves that you know it without sending it. The computation goes through Argon2id (64 MiB, 3 passes), which slows down guessing.
- **The login** is not stored. The server keeps a fingerprint of it, HMAC-SHA-256, whose key is outside the database.
- **The 24 words** are never sent.

An account left unused for 180 days is deleted.
