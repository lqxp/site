Open the chat, call your friend and read each other the eight words shown on both screens. If they are the same, in the same order, nobody has slipped in between you.

<!-- scene: verify -->

## Why check {#why}

When you add somebody, your devices exchange their keys. If the invitation link was intercepted, somebody may have answered in your friend’s place, with their own keys. The encryption would work, but with the wrong person.

The eight words are computed from each person’s key. Another key gives other words.

## How to do it {#how}

1. In the chat, open your friend’s profile, then the verification.
2. Call them, or meet them. It has to be a way in which you recognise their voice or their face. A written message is not enough.
3. Read the eight words in turn. They are in English in every language, so that they stay identical.
4. If they match, mark your friend as verified.

Side by side, you can scan their QR code instead. The same number also exists as 60 digits.

> One word is different? Tell the app that they do not match: it will send them nothing more. Add each other again with a new code, shown in person.

## If the key changes later {#changed}

A key changes when your friend restores their account, for example. The app warns you. If you had verified this friend, it also holds your messages back: nothing leaves until you verify again, or choose to continue anyway.

## In a group {#groups}

Each chat has its own key. Checking somebody in private does not check them in a group: it is done again, in the group. A group also shows six words for its list of members. If you have the same ones, you see the same list.

## Where the words come from {#words}

| | |
|---|---|
| List | 7,776 English words, published by the EFF |
| Number | 4 words for your key, 4 for your friend’s |
| Computation | a fingerprint of each contact key; the order does not depend on who is looking |

For a chat between two people, the app also makes a check without you: it publishes a fingerprint of its key in [the public log](/wiki/public-log) and compares your friend’s. If they do not match, it raises an alarm. The eight words remain the only check that depends on no server.
