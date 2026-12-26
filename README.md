# getqxchat.com

The website of QxChat and its handbook. Every page is drawn once, at build: the browser gets HTML, CSS and [`public/site.js`](./public/site.js), nothing from another host, no cookie.

```sh
bun install
bun run dev
bun run build      # static files in .output/public, with 404.html for the addresses that lead nowhere
bun run typecheck
```

## Where things are

- `app/words/<language>.ts`: every word of the pages. `content/<language>/`: the long texts (handbook, privacy, terms, legal notice, security reports), in Markdown.
- `app/words/scenes/<language>.ts`: the moving drawings at the top of six handbook pages: the sentence, the names and every text, explained at the top of the file. The figures follow by themselves. `app/scenes`: one small script for each drawing, one engine for all; `bun scripts/check-scenes.ts` checks the figures.
- `public/cli`, `app/utils/cli-screens.json`: what `qxp` really wrote on a terminal, played again on the home page. After a change of the CLI, record it again: `scripts/cli/films.py QXP FOLDER` where PostgreSQL is, then `scripts/cli/site.py FOLDER`. Never write a line of it by hand.
- A new language: its code in `app/utils/languages.ts`, its files in `app/words` and `app/words/scenes`, its texts in `content`. A text it does not have yet is shown in English.
- `app/utils/release-state.ts`: where QxChat 2.0 stands, `alpha` or `released`. Every page follows it.
- `app/qx`: the app's own components, colours and signs, copied by `bun run sync <path to the client's src>`. Never edited by hand.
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

## Licences

The code is under the AGPL-3.0 licence ([`LICENSE`](./LICENSE)). SN Pro and JetBrains Mono: SIL OFL 1.1. Material Symbols: Apache 2.0.
