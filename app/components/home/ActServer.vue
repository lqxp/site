<script setup lang="ts">
import screens from '~/utils/cli-screens.json'

/** What `qxp` really writes: recorded in a terminal, played again by /scenes/cli.js. Without script, its last picture. */
const { lang, w } = useWords()
type Row = [text: string, colour: string, style: number][]
const last = screens as unknown as Record<string, Record<Language, Record<'pc' | 'phone', Row[]>>>
// The font draws letters; the lines and marks it does not have keep the width of a cell.
const pieces = (text: string) => text.split(/(─+|✓)/).filter(Boolean)
const look = ([, colour, style]: Row[number]) => ({ color: colour || undefined, fontWeight: style & 1 ? 700 : undefined, opacity: style & 2 ? .6 : undefined })
useHead({ script: [{ src: '/scenes/cli.js', type: 'module', defer: true }] })
</script>

<template>
  <section class="act server deep" data-sheet="blue">
    <div class="cli" data-cli>
      <h2 class="big">{{ w.server.title }}</h2>
      <div class="picks" role="group" :aria-label="w.server.pick">
        <button v-for="([command, what], n) in w.server.lines" :key="command" type="button" :data-command="command" :aria-pressed="!n"><code>qxp {{ command }}</code>{{ what }}</button>
      </div>
      <div class="screen">
        <canvas aria-hidden="true" />
        <div v-for="([command], n) in w.server.lines" :key="command" :data-last="command" :hidden="n > 0">
          <img class="pc" :src="`/cli/${command}-${lang}-pc.svg`" alt="" loading="lazy" width="100" height="60">
          <pre v-for="(rows, size) in last[command!]![lang]" :key="size" :class="size" :style="{ '--cols': size === 'pc' ? 100 : 44 }"><span v-for="(row, y) in rows" :key="y" class="row"><template v-for="(run, x) in row" :key="x"><span :style="look(run)"><template v-for="(p, i) in pieces(run[0])" :key="i"><i v-if="p[0] === '─'" class="line" :style="{ width: `${p.length}ch` }" /><i v-else-if="p === '✓'" class="mark"><svg viewBox="0 0 10 20" aria-hidden="true"><path d="M1 11l3 3.5L9 6" /></svg></i><template v-else>{{ p }}</template></template></span></template>{{ '\n' }}</span></pre>
        </div>
      </div>
      <p class="under"><button type="button" data-stop><span class="again">{{ w.server.again }}</span><span class="stop">{{ w.server.stop }}</span></button><span>{{ w.server.real }}</span></p>
    </div>
  </section>
</template>

<style scoped>
.server { z-index: 4; }
.server { padding-inline-end: 0; }
.cli { display: grid; grid-template: auto auto 1fr / minmax(0, 4fr) minmax(0, 9fr); column-gap: clamp(24px, 3vw, 64px); }
h2 { grid-area: 1 / 1 / 3; font-size: clamp(min(2.9rem, 14.5vw), 5.3vw, 7rem); }
.picks { grid-area: 1 / 2; } .screen { grid-area: 2 / 2 / 4; }
.picks { display: flex; gap: 0; margin-left: 0; }
.picks button { flex: 1; min-height: 76px; padding: 14px clamp(16px, 2.4vw, 44px) calc(14px + var(--over)); margin-bottom: calc(-1 * var(--over)); border: 0; border-radius: var(--over) var(--over) 0 0; background: none; font-size: clamp(1rem, 1.3vw, 1.5rem); font-weight: 560; text-align: start; cursor: pointer; }
.picks button:hover { background: var(--_soft); }
.picks button[aria-pressed="true"] { background: #111318; color: #e1e5ef; }
.picks button:focus-visible { outline-offset: -6px; }
.picks code { display: block; font: 650 clamp(1.05rem, 1.9vw, 2.2rem)/1.2 var(--mono); letter-spacing: -.02em; white-space: nowrap; }
.screen { position: relative; padding: clamp(14px, 2vw, 36px); border-radius: 0 0 0 var(--over); background: #111318; color: #e1e5ef; container-type: inline-size; }
canvas { position: absolute; display: none; }
.plays canvas { display: block; width: calc(100% - 2 * clamp(14px, 2vw, 36px)); }
.plays [data-last] { visibility: hidden; }
pre { margin: 0; overflow: hidden; font-family: var(--mono); font-size: calc(100cqw / var(--cols) / .6); font-weight: 500; line-height: 1.2; font-variant-ligatures: none; text-rendering: geometricPrecision; }
[data-last] { position: relative; }
img { position: absolute; inset: 0 auto auto 0; width: 100%; height: auto; }
pre { position: relative; }
.row { display: block; height: 1.2em; }
.line { display: inline-block; height: 1px; background: currentColor; vertical-align: .3em; }
.mark { display: inline-block; width: 1ch; height: 1em; }
.mark svg { display: block; width: 1ch; height: 1.2em; margin-top: -.1em; fill: none; stroke: currentColor; stroke-width: 1.8; }
.phone { display: none; }
.under { grid-area: 3 / 1; align-self: end; display: grid; justify-items: start; gap: 14px; }
.under button { min-height: 48px; padding: 8px 24px; border: 0; border-radius: 24px; background: var(--_strong); font-weight: 650; cursor: pointer; }
.under button:hover { background: var(--_soft); }
.plays .again, .cli:not(.plays) .stop { display: none; }
:root:not(.js) :is(.picks, .under button) { display: none; }
:root:not(.js) .screen { margin-top: 24px; border-radius: var(--over); }
@media (width < 1000px) {
  .server { padding-inline-end: var(--gut); }
  .cli { display: block; } .picks { margin-top: 32px; } .under { margin-top: 20px; }
  .screen { border-radius: 0 var(--over) var(--over) var(--over); }
}
@media (width < 760px) {
  .server { padding-inline: 8px; } h2 { margin-inline: calc(var(--gut) - 8px); }
  .pc { display: none; } .phone { display: block; }
  .picks button { min-width: 0; padding-inline: clamp(8px, 3vw, 14px) 2px; font-size: clamp(min(.8rem, 4vw), 4vw, 1.1rem); }
  .picks code { font-size: clamp(min(.95rem, 4vw), 4vw, 1.2rem); }
  .under { margin-inline: calc(var(--gut) - 8px); }
}
</style>
