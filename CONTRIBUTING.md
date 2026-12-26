# Contributing to site

## Run it

You need [Bun](https://bun.sh).

```sh
git clone https://github.com/lqxp/site
cd site
bun install
bun run dev
```

`bun run build` writes the static files into `.output/public`. `bun run typecheck` checks the types.

## Fix a word

| What | Where |
|---|---|
| The words of the pages | `app/words/en.ts`, `app/words/fr.ts` |
| The handbook, privacy, terms | `content/en/`, `content/fr/` |
| The moving drawings of the handbook | `app/scenes/`, their words in `app/words/scenes/` |
| What the terminal shows | `public/cli/`, recorded. Never written by hand |

A new language is one more file in each of these places. A text it does not have yet is shown in English.

More of how it is made:

- `app/scenes`: one small script for each drawing, one engine for all. `bun scripts/check-scenes.ts` checks their figures.
- `public/cli`, `app/utils/cli-screens.json`: after a change of the command line, record it again with `scripts/cli/films.py QXP FOLDER` where PostgreSQL is, then `scripts/cli/site.py FOLDER`.
- `app/utils/release-state.ts`: where QxChat 2.0 stands, `alpha` or `released`. Every page follows it.
- `app/qx`: the app's own components, colours and icons, copied by `bun run sync <path to the client's src>`. Never edited by hand.
- `app/pages/compare.vue`: each fact with the page it comes from. Read them again before changing the date.
- `server/plugins/head.ts`: the content security policy, written into each page.

## The web server

`update.sh` builds and publishes on the server, writes the rules nginx needs, reloads it if they changed, then checks that an unknown address is answered with 404.

The rules come from `scripts/nginx.ts`: the page of each address, the “not found” page with the status 404, in French under `/fr`, and a permanent redirection for each address of the older sites (`app/utils/moved.ts`). They are written because that list changes with the pages. On NixOS, once:

```nix
services.nginx.virtualHosts."getqxchat.com".extraConfig = ''
  include /etc/nixos/data/getqxchat.com/site.conf;
'';
```

Take the `root` and the `locations."/"` of that host out: the file holds both. The file must exist before nginx starts with this line, so run `update.sh` first.

The site goes through Cloudflare. Two of its settings must be off for what the site says of itself to stay true: Network Error Logging (browsers would send reports to Cloudflare) and Email Address Obfuscation (it adds a script and hides the mail address from whoever has none).

## Fonts and icons

SN Pro and JetBrains Mono are under the SIL Open Font License, Material Symbols under Apache 2.0.
