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
- A new language: its code in `app/utils/languages.ts`, its files in `app/words` and `app/words/scenes`, its texts in `content`. A text it does not have yet is shown in English.
- `app/utils/release-state.ts`: where QxChat 2.0 stands, `alpha` or `released`. Every page follows it.
- `app/qx`: the app's own components, colours and signs, copied by `bun run sync <path to the client's src>`. Never edited by hand.
- `app/pages/compare.vue`: each fact with the page it comes from. Read them again before changing the date.
- `server/plugins/head.ts`: the content security policy, written into each page.

`update.sh` builds and publishes on the server. The web server must answer unknown addresses with `404.html` and the status 404.

## Licences

The code is under the AGPL-3.0 licence ([`LICENSE`](./LICENSE)). SN Pro and JetBrains Mono: SIL OFL 1.1. Material Symbols: Apache 2.0.
