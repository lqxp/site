Sound and picture are encrypted on your device with a key taken from the chat. They go through a relay on the server, which passes them on without being able to open them.

<!-- scene: call -->

## How it goes {#steps}

1. Your device announces the call in the chat, as an encrypted message. It rings for 60 seconds.
2. Each device comes to the **Studio** with a [token](/wiki/tokens). The Studio gives it a random number and passes encrypted blocks between participants.
3. Sound and picture go through the **Pons**, the relay.

## The encryption {#encryption}

| Layer | Between whom | Algorithms |
|---|---|---|
| SFrame (RFC 9605) | the participants | AES-256-GCM, SHA-512, key taken from MLS |
| Signature | each device and the others | ML-DSA-44, every second |
| DTLS-SRTP | the device and the relay | the browser’s, classical |

The SFrame key is new each time a device enters a call and at each epoch of the group. Since it comes from MLS, it has the same post-quantum key exchange as messages.

With SFrame alone, one participant could pass for another. That is why each device signs, every second, the fingerprint of what it sent.

## What the relay sees {#relay}

| It sees | It does not see |
|---|---|
| the internet address of connected devices | the sound, the picture, the shared screen |
| the number of participants, the length, the data rate | their name, their account, the chat |
| when somebody speaks | what they say |

Voice leaves at a constant 24 kbit/s, so that the size of the packets does not betray the words. During a silence, sending stops: the relay and the network can therefore tell when you speak.

The Studio and the Pons keep everything in memory. They write no table and no log, and everything disappears with the last participant.

## Your internet address {#address}

A call always goes through the relay, even between two people. So your friend never receives your address. The server sees it during the call.

## In a group {#groups}

A group can reserve starting calls to its owner and its admins. When somebody is removed from the group, the epoch changes and they no longer have the key of the call.
