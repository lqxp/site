A new server only accepts people who were invited. You make invitations with the admin key, and each one serves for a single account.

## Make invitations {#create}

In `deploy/production`, this command makes ten, valid for seven days:

```sh
qxp=$(docker compose ps -q qxp)
docker run --rm -i --read-only --tmpfs /tmp --network "container:$qxp" \
  "$(docker inspect -f '{{.Image}}' "$qxp")" sh -c 'umask 077; cat >/tmp/a
  qxp admin request --key-file /tmp/a --url http://127.0.0.1:8092 --method POST \
    --path /admin/v1/invites --body "{\"count\":10,\"days\":7}"' < data/operator/admin.key
```

The answer holds ten codes. To turn one into a link, put it after the `#`:

```
https://chat.example.org/app/signup#<code>
```

- `count` goes from 1 to 100, `days` from 1 to 30.
- Send each person a different link, over a safe channel.
- The server keeps only the fingerprint of the codes. It cannot give them to you again.
- The browser does not send the part after `#` when it loads the page.

The command runs in a container of its own, which disappears with the key when it ends.

## Choose who may sign up {#mode}

In the same command, replace the method, the path and the body:

| Effect | End of the command |
|---|---|
| Open to everyone | `--method PUT --path /admin/v1/registration --body "{\"mode\":\"open\"}"` |
| By invitation | the same, with `invite` |
| Closed to all | the same, with `closed` |
| Count the invitations waiting | `--method GET --path /admin/v1/invites` |
| Cancel all invitations waiting | `--method DELETE --path /admin/v1/invites` |

Accounts that already exist are not affected.

## And then {#after}

An invitation opens an account on your server. It adds nobody as a friend: people then [exchange their codes](/wiki/chats#add).
