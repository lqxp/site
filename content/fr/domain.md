Ton serveur a besoin d’un nom de domaine et d’un certificat. Par défaut, le script obtient le certificat chez Let’s Encrypt et le renouvelle tout seul.

## Faire pointer le nom {#dns}

Chez ton fournisseur de domaine, ajoute un enregistrement `A` vers l’adresse IPv4 de la machine, et `AAAA` si elle a une adresse IPv6. Vérifie avant d’installer :

```sh
getent hosts chat.example.org
```

L’adresse de ta machine doit s’afficher.

## Choisir le certificat {#certificate}

| Option de `install.sh` | Quand | Ce que tu fais |
|---|---|---|
| `--tls acme` (par défaut) | le port 80 est joignable d’internet | rien : le renouvellement est contrôlé deux fois par jour |
| `--tls existing` | tu as déjà un certificat | place `fullchain.pem` et `privkey.pem` dans `data/tls` |
| `--tls self-signed` | un essai sur ta machine | rien ; les navigateurs afficheront une alerte |

La clé du certificat doit être ECDSA P-384 ou RSA de 3 072 bits au moins. P-256 est refusé.

Quand tu remplaces toi-même un certificat :

```sh
docker compose exec nginx nginx -s reload
./check.sh tls
```

Le contrôle a besoin d’OpenSSL 3.5 ou plus récent.

## Ce que la façade accepte {#front}

- **TLS 1.3 seulement**, avec un échange de clés qui résiste aussi à un ordinateur quantique : X25519MLKEM768 ou SecP384r1MLKEM1024. Un vieux navigateur ne se connecte pas.
- **Aucune reprise de session TLS.** Elle permettrait de rapprocher deux connexions du même appareil.
- **Aucun journal d’accès.** L’adresse du visiteur n’est pas non plus transmise au programme.

Seul nginx est visible d’internet, sur les ports 80 et 443. Les ports 8090, 8091 et 8092 restent dans la machine ; ne les ouvre pas.

## Derrière un autre serveur web {#proxy}

Un intermédiaire qui déchiffre TLS, comme un service de protection en ligne, verrait les adresses de tous les visiteurs et choisirait lui-même le chiffrement. Fais arriver les connexions directement jusqu’au nginx de QxChat, sans les déchiffrer en route.

## Garder le même nom {#keep}

Le nom fait partie des liens d’invitation et de la configuration des applications. Choisis-en un que tu garderas.
