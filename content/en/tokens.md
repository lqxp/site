Each deposit costs a single-use token. The Guichet gives each account a limited number of them, but signs them blind: when a token is spent, nothing in it points to the account that received it.

## The problem {#problem}

Without a limit, a program could flood the server or a group. A limit per account would force the Poste to know which account is sending. Tokens keep the two questions apart: “do you have an account?” at the Guichet, “do you still have a token?” at the Poste.

## Signing blind {#blind}

1. The device draws a random number and masks it.
2. It connects to the Guichet with its account. The Guichet signs the masked number without seeing it.
3. The device removes the mask. It now has a number and a valid signature.
4. Later, it gives them to the Poste, over another connection and without an account.
5. The Poste checks the signature with the public key, then notes the number so as to refuse a second use.

The Guichet never saw that number. Even by comparing their data, the two parts cannot compute a link between the token and the account. The time and the internet address are still visible during the connection; devices therefore take their tokens in advance.

## The details {#details}

| | |
|---|---|
| Standard | Privacy Pass, RFC 9578, type 2; blind RSA signature of 2,048 bits, RFC 9474 |
| Keys | one per use and per day, written in advance in the [public log](/wiki/public-log) |
| Separate uses | deposit, receiving, sending and reading objects, “typing”, call, report… |
| Limit | 10,000 tokens per account and per day, by default |
| Counter | in memory only, never in the database |
| Spent tokens | kept for 3 days, then deleted |

A signing key made for one person alone would make it possible to follow them. So the app refuses any key that is missing from the public log, and two different keys for the same use and the same day.

## Its limit {#quantum}

RSA does not resist a future quantum computer. Whoever had one could make false tokens, and so abuse the server. They could not read a message, nor find out who received a token: the mask does not rest on the difficulty of RSA.
