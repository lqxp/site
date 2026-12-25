Your server needs a domain name and a certificate. By default the script gets the certificate from Let’s Encrypt and renews it by itself.

## Point the name {#dns}

At your domain provider, add an `A` record to the machine’s IPv4 address, and `AAAA` if it has an IPv6 address. Check before you install:

```sh
getent hosts chat.example.org
```

Your machine’s address should appear.

## Choose the certificate {#certificate}

| Option of `install.sh` | When | What you do |
|---|---|---|
| `--tls acme` (default) | port 80 can be reached from the internet | nothing: renewal is checked twice a day |
| `--tls existing` | you already have a certificate | put `fullchain.pem` and `privkey.pem` in `data/tls` |
| `--tls self-signed` | a test on your own machine | nothing; browsers will show a warning |

The certificate’s key must be ECDSA P-384 or RSA of at least 3,072 bits. P-256 is refused.

When you replace a certificate yourself:

```sh
docker compose exec nginx nginx -s reload
./check.sh tls
```

The check needs OpenSSL 3.5 or later.

## What the front accepts {#front}

- **TLS 1.3 only**, with a key exchange that also resists a quantum computer: X25519MLKEM768 or SecP384r1MLKEM1024. An old browser does not connect.
- **No TLS session resumption.** It would allow two connections of the same device to be matched.
- **No access log.** The visitor’s address is not passed on to the program either.

Only nginx can be seen from the internet, on ports 80 and 443. Ports 8090, 8091 and 8092 stay inside the machine; do not open them.

## Behind another web server {#proxy}

A middle server that decrypts TLS, such as an online protection service, would see every visitor’s address and choose the encryption itself. Let connections reach QxChat’s nginx directly, without decrypting them on the way.

## Keep the same name {#keep}

The name is part of the invitation links and of the apps’ configuration. Choose one that you will keep.
