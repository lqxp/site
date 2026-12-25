Un nouveau serveur n’accepte que les personnes invitées. Tu crées des invitations avec la clé d’administration, et chacune sert pour un seul compte.

## Créer des invitations {#create}

Dans `deploy/production`, cette commande en crée dix, valables sept jours :

```sh
qxp=$(docker compose ps -q qxp)
docker run --rm -i --read-only --tmpfs /tmp --network "container:$qxp" \
  "$(docker inspect -f '{{.Image}}' "$qxp")" sh -c 'umask 077; cat >/tmp/a
  qxp admin request --key-file /tmp/a --url http://127.0.0.1:8092 --method POST \
    --path /admin/v1/invites --body "{\"count\":10,\"days\":7}"' < data/operator/admin.key
```

La réponse contient dix codes. Pour en faire un lien, ajoute un code après le `#` :

```
https://chat.example.org/app/signup#<code>
```

- `count` va de 1 à 100, `days` de 1 à 30.
- Envoie un lien différent à chaque personne, par un canal sûr.
- Le serveur ne garde que l’empreinte des codes. Il ne peut pas te les redonner.
- La partie après `#` n’est pas envoyée par le navigateur quand il charge la page.

La commande tourne dans un conteneur à part, qui disparaît avec la clé quand elle finit.

## Choisir qui peut s’inscrire {#mode}

Dans la même commande, remplace la méthode, le chemin et le contenu :

| Effet | Fin de la commande |
|---|---|
| Inscription libre | `--method PUT --path /admin/v1/registration --body "{\"mode\":\"open\"}"` |
| Sur invitation | la même, avec `invite` |
| Fermée à tous | la même, avec `closed` |
| Compter les invitations en attente | `--method GET --path /admin/v1/invites` |
| Annuler toutes les invitations en attente | `--method DELETE --path /admin/v1/invites` |

Les comptes déjà créés ne sont pas touchés.

## Et ensuite {#after}

Une invitation ouvre un compte sur ton serveur. Elle n’ajoute personne comme ami : chacun [échange ensuite son code](/wiki/chats#add).
