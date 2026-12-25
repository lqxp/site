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
.first { padding: clamp(36px, 5vw, 96px) 0 0; }
h1, .first .say { padding-inline: var(--gut); }
.first .say { margin-top: 1.1em; }
ul { margin: 0; padding: 0; list-style: none; }
.first ul { margin-top: clamp(56px, 7vw, 140px); }
/* A stair on its side: each step starts further in and lies on the ones before, which go on under it. */
.first ul { overflow: clip; }
.first li { position: relative; margin-left: calc(var(--i) * 8.4vw); }
.first li a::after { position: absolute; top: 100%; right: 0; left: 0; height: 200vh; background: var(--_f); content: ""; pointer-events: none; }
.first li:last-child a { padding-bottom: calc(clamp(26px, 3vw, 60px) + var(--over)); }
.first a { display: grid; grid-template-columns: 1fr minmax(0, 22em) auto; gap: 8px 32px; align-items: center; padding: clamp(26px, 3vw, 60px) var(--gut); border-radius: var(--over) 0 0 0; text-decoration: none; }
strong { font-size: clamp(min(2.6rem, 13vw), 7vw, 8.8rem); font-weight: 720; line-height: .95; letter-spacing: -.042em; }
.first a span { font-size: clamp(1.1rem, 1.5vw, 1.8rem); font-weight: 560; line-height: 1.35; }
.first a :deep(svg) { width: clamp(32px, 3.6vw, 64px); height: auto; transition: translate var(--m-expressive-fast-spatial-duration) var(--m-expressive-fast-spatial); }
.first a:hover :deep(svg) { translate: .5vw 0; }
.first a:active { background: color-mix(in srgb, var(--_f) 90%, #000); }
.first a:focus-visible { outline-offset: -16px; }
.code { background: var(--c-surface); }
.code ul { margin: clamp(32px, 4vw, 80px) calc(-1 * var(--gut)) 0; }
.code a { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 32px; padding: clamp(12px, 1.3vw, 26px) var(--gut); text-decoration: none; }
.code a:hover { background: var(--c-surface-container-high); }
.code a:active { background: var(--c-surface-container-highest); }
.code a:focus-visible { outline-offset: -6px; }
code { font-family: var(--mono); font-weight: 600; letter-spacing: -.045em; }
.code code { font-size: clamp(min(2.3rem, 11.5vw), 5.4vw, 6.8rem); line-height: 1.15; }
.code a span { color: var(--c-on-surface-variant); font-size: clamp(1.1rem, 1.5vw, 1.8rem); font-weight: 560; }
.start { display: grid; grid-template-columns: 5fr 7fr; gap: 40px 48px; align-items: center; padding-inline-end: 0; }
.start .say { margin-top: 1em; }
pre { overflow-x: auto; margin: 0; padding: clamp(28px, 3.4vw, 68px) clamp(24px, 3vw, 60px); border-radius: var(--over) 0 0 var(--over); background: var(--_strong); font-size: clamp(1.1rem, 1.85vw, 2.3rem); line-height: 1.75; }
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
