This text says what the public server of QxChat 2.0 receives, what it keeps and for how long. It describes what the program does, with the settings it ships with.

## 1. Who is responsible {#controller}

QxChat is software anyone can install. Whoever runs the server you use is responsible for what it keeps:

- on our public server, `qxch.at`, that is us, and this text applies;
- on a friend’s or a community’s server, it is the person who runs it: ask them for their rules;
- on your own server, it is you.

Our name and addresses are in the [legal notice](/legal#publisher). For any question about your data: [contact@qxch.at](mailto:contact@qxch.at).

## 2. What we refuse {#principles}

- **Asking who you are.** QxChat asks for no email address, no phone number and no real name.
- **Selling or renting data.** There is no advertising.
- **Counting what you do.** Neither the app nor this site contains a measuring tool, or a report sent to a third party.
- **Noting visits.** The server keeps no log of internet addresses.

## 3. What the server keeps {#retention}

| What | What it is | For how long |
|---|---|---|
| Your account | a fingerprint of your username, what it takes to check your password without knowing it, the day of creation, the week of your last sign-in, your badges | until you delete it, or after 180 days without signing in |
| Your devices | for each, a number, a public key and an end hour | 365 days, extended when the device is used |
| Your messages | encrypted envelopes, with a label and a day; no sender, no recipient | 7 days at most |
| Your files | encrypted blocks | 7 days at most |
| Your account’s backup | an encrypted block, tied to no account | 180 days without renewal |
| An invitation to sign up | a fingerprint of the code, its last day | until it is used or ends |
| A report sent from the app | a text encrypted for the administrators, with its day; your account is not noted | 30 days |
| A public channel | its messages, which anyone can read | without limit |
| The public log | keys and fingerprints, to spot a false version or a false key | without limit |
| The administration log | the administrators’ actions, to the hour; granting a badge leaves the fingerprint of the username there | without limit |

The server only knows the week of your last sign-in. An abandoned account is therefore deleted between 180 and 193 days after it.

A few things live even shorter, such as the short code of an invitation: 10 minutes. [The full table is in the handbook](/wiki/what-is-stored).

## 4. What the server sees without keeping it {#seen}

While you are connected, the server sees your internet address and the time. It needs them to answer you and to slow down abuse. It does not record them. The apps go through Tor unless you turn it off in the settings: the server then does not see your address. The web page connects directly.

During a call, sound and picture go through our relay. It cannot open them. It sees the internet addresses and the moments when someone speaks, and keeps none of it.

The server cannot read your messages, your files or your calls. It receives neither your password, nor your 24 words, nor the list of your contacts, nor that of your groups. We do not record who talks to whom. That is a rule of our program, not an impossibility: [what is protected, and what is not](/wiki/what-is-protected).

## 5. Why {#use}

We use this data for three things: opening your account, delivering your messages and calls, protecting the service from abuse. Never to draw a portrait of you, nor to train an artificial intelligence model.

Under European law, the first two rest on the contract between you and us, the [terms](/terms). The third rests on our legitimate interest in keeping the service running.

## 6. What stays on your device {#device}

The app keeps your messages, your contacts and your keys in an encrypted vault, on your device. In a browser, this vault is in the space the browser sets aside for the page, with your settings. Clearing the browser’s data clears it too.

On Android, the app asks for:

- **the microphone**, for calls and voice messages;
- **notifications**, to let you know;
- **screen sharing**, each time you start one;
- the right to stay open in the background, to receive your messages without going through Google’s notification service.

It asks for neither your contacts nor your location. Permissions can be taken back in the phone’s settings.

## 7. Who else receives something {#sharing}

- **Your friends** receive what you send them, your name and your picture. They can keep them.
- **The server’s administrators** read the reports sent to them.
- **The network host**, named in the [legal notice](/legal#hosting), carries encrypted data.
- **The Tor network**, when it is on, carries your connection.
- **An authority**, if the law obliges us. We can only hand over what we have: the table in section 3. No readable messages, no internet address, no contact list.

Nobody else. The apps’ updates come from the QxChat server itself.

### When you visit this site {#website}

The website getqxchat.com goes through the network of **Cloudflare, Inc.** Your browser connects to Cloudflare, which [decrypts the request](https://developers.cloudflare.com/fundamentals/concepts/how-cloudflare-works/), passes it to our server and hands you the answer. So Cloudflare sees your internet address, the pages you open and what your browser sends with each request. It also [gives your address](https://developers.cloudflare.com/fundamentals/reference/http-headers/) to our server.

According to [its own policy](https://www.cloudflare.com/privacypolicy/), Cloudflare processes this information for the sites that use it, also uses it to spot and block attacks, and keeps it mainly in the United States and the European Economic Area.

This site sets no cookies. It only remembers your choice of theme, light or dark, in your browser.

## 8. Deleting your account {#deletion}

In the settings, choose “Delete account” and give your password. The server immediately erases your account, your devices, your badges and your backup. The app erases its vault.

What remains after that:

- what your friends have already received, on their side;
- envelopes still waiting, for 7 days at most;
- a copy in our encrypted backups, for 30 days at most;
- the lines of the public log and of the administration log, which cannot be erased.

If you have lost your password, your 24 words let you choose another. With neither, we cannot know that the account is yours: it will be erased on its own after 180 days without signing in.

## 9. Your rights {#rights}

The law gives you the right to see your data, correct it, erase it, limit its use, object to it and receive a copy. The app already shows you your name, your picture and your devices, and lets you change or erase them.

For the rest, write to [contact@qxch.at](mailto:contact@qxch.at). We answer within a month at most. As we do not know who you are, we will ask you to prove that the account is yours, without ever asking for your password or your 24 words.

You can also complain to your country’s authority. In France, that is the [CNIL](https://www.cnil.fr/en/home).

## 10. Where the data is {#transfers}

The public server is in France. The hosts’ exact addresses are in the [legal notice](/legal#hosting). Only visits to this site go through Cloudflare, which may process data outside Europe.

## 11. Children {#children}

QxChat is not made for people under 13. The [terms](/terms#accepting-these-terms) say what applies between 13 and 15. If a younger child has an account, write to us.

## 12. If this text changes {#changes}

The new version is published here, with its date. An important change is announced on this page and on the Discord before it applies.
