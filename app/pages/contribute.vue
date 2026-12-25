<script setup lang="ts">
import MaterialSymbol from '~/qx/ui/icons/MaterialSymbol.vue'
import { chevronRight } from '~/qx/ui/icons/symbols'

definePageMeta({ sheet: 'brick' })
const { w } = useWords()
usePage(() => w.value.contribute.page[0]!, () => w.value.contribute.page[1]!)
const colours = ['gold', 'green', 'blue', 'red']
const start = ['git clone https://github.com/lqxp/client', 'cd client', 'bun install', 'bun run dev']
</script>

<template>
  <div>
    <section class="act first" data-sheet="brick">
      <h1 class="huge"><Lines :of="w.contribute.title" /></h1>
      <p class="say">{{ w.contribute.text }}</p>
      <ul>
        <li v-for="([what, how, where], i) in w.contribute.ways" :key="what" :style="{ '--i': i }">
          <a class="lit" :data-sheet="colours[i]" :href="links[where]" rel="noopener"><strong>{{ what }}</strong><span>{{ how }}</span><MaterialSymbol :icon="chevronRight" /></a>
        </li>
      </ul>
    </section>
    <section class="act code deep">
      <h2 class="big"><Lines :of="w.contribute.where" /></h2>
      <ul><li v-for="[name, what, where] in w.contribute.repos" :key="name"><a :href="links[where]" rel="noopener"><code>{{ name }}</code><span>{{ what }}</span></a></li></ul>
    </section>
    <section class="act start deep" data-sheet="blue">
      <div><h2 class="big"><Lines :of="w.contribute.start" /></h2><p class="say">{{ w.contribute.startText }}</p></div>
      <pre tabindex="0"><code><span v-for="line in start" :key="line">{{ line }}{{ '\n' }}</span></code></pre>
    </section>
    <section class="act hello lit" data-sheet="brick">
      <h2 class="big"><Lines :of="w.contribute.hello" /></h2>
      <div><p class="say">{{ w.contribute.helloText }}</p><p class="do"><a class="go" :href="links.discord" rel="noopener">{{ w.contribute.go }}</a></p></div>
    </section>
  </div>
</template>

<style scoped>
.first { padding: var(--top) 0 0; }
h1, .first .say { margin-inline: var(--gut); }
.first .say { margin-top: 1.1em; }
ul { margin: 0; padding: 0; list-style: none; }
.first ul { margin-top: 48px; }
/* A stair on its side: each step starts further in and lies on the ones before, which go on under it. */
.first ul { overflow: clip; }
.first li { position: relative; margin-left: calc(var(--i) * 3.4vw); }
.first li a::after { position: absolute; top: 100%; right: 0; left: 0; height: 200vh; background: var(--_f); content: ""; pointer-events: none; }
.first li:last-child a { padding-bottom: calc(24px + var(--over)); }
.first a { display: grid; grid-template-columns: 1fr minmax(0, 22em) auto; gap: 8px 32px; align-items: center; padding: 24px var(--gut); border-radius: var(--over) 0 0 0; text-decoration: none; }
strong { font-size: var(--t-show); font-weight: 720; line-height: 1.1; letter-spacing: -.03em; }
.first a span { font-weight: 520; line-height: 1.4; }
.first a :deep(svg) { width: 28px; height: auto; transition: translate var(--m-expressive-fast-spatial-duration) var(--m-expressive-fast-spatial); }
.first a:hover :deep(svg) { translate: .5vw 0; }
.first a:active { background: color-mix(in srgb, var(--_f) 90%, #000); }
.first a:focus-visible { outline-offset: -16px; }
.code { background: var(--c-surface); }
.code ul { margin: 32px calc(-1 * var(--gut)) 0; }
.code a { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); align-items: baseline; gap: 4px 48px; padding: 12px var(--gut); text-decoration: none; }
.code a:hover { background: var(--c-surface-container-high); }
.code a:active { background: var(--c-surface-container-highest); }
.code a:focus-visible { outline-offset: -6px; }
code { font-family: var(--mono); font-weight: 600; letter-spacing: -.045em; }
.code code { font-size: var(--t-small); line-height: 1.3; }
.code a span { color: var(--c-on-surface-variant); font-weight: 520; }
.start { display: grid; grid-template-columns: 5fr 7fr; gap: 40px 48px; align-items: center; }
.start .say { margin-top: 1em; }
pre { overflow-x: auto; margin: 0; padding: 24px 28px; border-radius: 28px; background: var(--_strong); font-size: var(--t-text); line-height: 1.75; }
pre span { display: block; }
.hello { display: grid; grid-template-columns: 7fr 5fr; gap: 32px 48px; align-items: end; }
@media (width < 1100px) { .start, .hello { grid-template-columns: minmax(0, 1fr); } }
@media (width < 760px) {
  .first li { margin-left: calc(var(--i) * 22px); }
  .first a { grid-template-columns: minmax(0, 1fr) auto; }
  .first a span { grid-column: 1; grid-row: 2; }
  .first a :deep(svg) { grid-area: 1 / 2 / 3; }
}
</style>
