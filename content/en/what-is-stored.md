The server keeps as little as possible, and nearly everything has an end date. An encrypted message stays for seven days at most, even if nobody came to fetch it.

<!-- scene: stored -->

## What passes through {#moving}

| What | How long |
|---|---|
| Short invitation code | 10 minutes |
| Number of a deposit, to avoid duplicates | 49 hours |
| Number of a spent token | 3 days |
| Envelope: message, reaction, receipt | 7 days at most |
| File, picture, group change | 7 days at most |
| “Typing”, signals of a call, failed logins | in memory, never written |

An envelope is filed with a sequence number, its label and its day. The label contains the current hour. Neither the internet address nor the account is there.

The Poste also keeps the signed states of its list, for the same time. They are dated and follow each other at two seconds at the closest: they show roughly when an envelope arrived, not whom it came from.

## What lasts {#lasting}

| What | Content | How long |
|---|---|---|
| Account | fingerprint of the login, OPAQUE data, day of creation, week of the last login, badges given by the server | until you delete it, or 180 days without a login |
| Session of a device | a number, a public key, an end hour | 365 days, extended while the device is used |
| Account backup | an encrypted block, tied to no account | 180 days without renewal |
| Sign-up invitation | fingerprint of the code, last day | until it is used or ends |
| Report | encrypted for the admins’ devices | 30 days by default |
| Public channel | its messages, which anyone can read | no limit |
| Public log | [keys and fingerprints](/wiki/public-log) | no limit |
| Admin log | what the admins did, to the hour | no limit |

The server only knows the week of your last login. An abandoned account is therefore deleted between 180 and 193 days after it.

## Backup copies {#copies}

An operator can back up the database. These copies are encrypted for a key that does not have to stay on the server, and deleted after 30 days. So deleted data can remain in a copy for up to 30 days, or longer if the operator stores it elsewhere.

## What is never recorded {#never}

- the text of your messages, your files in clear, the sound of a call;
- your password, your 24 words, your login in clear;
- the list of your contacts or your groups;
- who wrote to whom;
- a log of visits or of internet addresses.

That is what our program does, under a [free licence](/wiki/check-the-code#source). A machine can always be modified by the person who runs it.
