The server cannot read your messages, your files or your calls. It does see that devices connect, and you have to trust it not to write that down.

## Depending on who is looking {#who}

| Who | What they can read or see | What they cannot |
|---|---|---|
| The server | internet addresses, connection times, number of envelopes | texts, files, voice, names, members of a group |
| Your internet provider | that you connect to this server | the rest |
| Somebody who copies the database | encrypted blocks and [this table](/wiki/what-is-stored) | your messages, your password, your login in clear |
| A friend | what you send them, your receipts | your internet address, your other chats |
| Whoever holds your open device | everything you read | nothing stops them |

## Who talks to whom {#who-talks}

We keep no record of it. The database has no sender, no recipient and no contact list. No internet address is written there. The web server keeps no log of visits.

That is a rule of our program, not an impossibility. A modified server could watch connections while they happen and infer links from them. If you would rather not depend on us, you can use Tor in the apps, or [your own server](/wiki/self-hosting).

## What QxChat does not protect {#not}

- **Your internet address.** The server sees it while you are connected, unless you use Tor. The apps have a “Use Tor” setting. The web page connects directly.
- **What your friend does.** They can copy, photograph, show.
- **Proof of a message.** Messages are signed: a recipient can prove that you wrote them.
- **Public channels.** Anyone can read them, the server’s operator too.
- **A compromised device.** Spyware reads the screen before any encryption.
- **The web page, against the operator.** Its code comes from the server at each visit. A dishonest operator could serve other code. The installed app does not have this problem.
- **Timing.** Somebody who watches the whole network can match a message that leaves with one that arrives. The random delay hinders this without preventing it.

## In twenty years {#later}

A conversation copied today could be attacked later with a quantum computer. The keys of your messages and calls therefore combine a classical exchange with a post-quantum one: both would have to be broken. Some exceptions remain, none of which lets anyone read messages: [the list](/wiki/keys#exceptions).

## What is not done yet {#audit}

No outside team has checked QxChat 2.0. [What you can check yourself](/wiki/check-the-code). Found a flaw? [Tell us](/security/report).
