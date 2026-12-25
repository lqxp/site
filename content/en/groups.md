A group shares a key, and that key changes each time somebody comes or goes. Somebody who was removed cannot read what follows; somebody who was added cannot read what came before.

<!-- scene: group -->

## MLS {#mls}

QxChat uses MLS, the group protocol of RFC 9420, with the OpenMLS library. A chat between two people is a group of two and follows the same rules.

- Each **device** is a member. Somebody with three devices takes three places.
- The state of the keys is called an **epoch**. Any change to the group opens a new one.
- The keys form a **tree**. To change one, you do not tell each member separately, but whole branches. That keeps a large group usable.

## When the keys change {#when}

| Event | Effect |
|---|---|
| a member joins | a new epoch; they only receive what follows |
| a member leaves or is removed | a new epoch, whose key is not sent to them |
| a device is removed from an account | the same, in each of its chats |
| 50 messages sent by a device | it renews its keys |
| 24 hours after a message, 7 days at most | it renews its keys |

These renewals help if a key was stolen: after them, the thief can no longer follow the chat.

The keys of the two previous epochs are kept for 24 hours at most, for late messages. Then they are erased.

## Who may do what {#policy}

The roles, the way to join, the message timer and the list of bans are part of the group’s encrypted state. The server does not know them and cannot enforce them. So each app checks every change. If a modified app removes somebody without the right to do so, all the others ignore that change.

Two members who do not have the same rules do not have the same keys: a disagreement shows at once.

## One identity per chat {#identity}

In each chat, your account uses a different contact key. Two members of two different groups cannot tell from the keys that it is the same person. The same name or the same picture can still show it.

## What the server sees {#server}

Labels, envelopes and encrypted objects. It has no group number and no list of members. It does see a hint of size: the label tells whether a chat has more than 32 devices.
