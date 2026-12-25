<script setup lang="ts">
// What the web server answers, with the status 404, for any address that leads nowhere (scripts/nginx.ts).
definePageMeta({ sheet: 'red' })
const { w, to } = useWords()
useSeoMeta({ title: () => `${w.value.lost.page} · QxChat`, robots: 'noindex' })
const colours = ['gold', 'green', 'blue', 'ink']
</script>

<template>
  <section class="lost" data-sheet="red">
    <div class="words">
      <h1 class="huge"><Lines :of="w.lost.title" /></h1>
      <div><p class="say">{{ w.lost.text }}</p><p class="do"><NuxtLink class="go" :to="to('/')">{{ w.lost.go }}</NuxtLink></p></div>
    </div>
    <ul>
      <li v-for="([label, page], i) in w.lost.ways" :key="page" :style="{ '--i': i }"><NuxtLink class="lit" :data-sheet="colours[i]" :to="to(page!)">{{ label }}</NuxtLink></li>
    </ul>
  </section>
</template>

<style scoped>
.lost { display: grid; grid-template-rows: 1fr auto; min-height: calc(100svh - 80px); overflow: clip; }
.words { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 32px 48px; align-items: end; align-self: center; padding: 40px var(--gut) 56px; }
h1 { font-size: var(--t-home); }
/* A pile seen from the front: each sheet stands higher than the one before and lies over its edge. */
ul { --w: calc((100% - 2 * var(--gut)) / 4); display: grid; grid-template-columns: calc(var(--gut) + var(--w)) var(--w) var(--w) 1fr; align-items: end; margin: 0; padding: 0; list-style: none; }
li { margin-left: calc(-1 * var(--over)); }
li:first-child { margin: 0; }
a:not(.go) { display: block; height: calc(120px + var(--i) * 40px); padding: 24px calc(var(--over) + 8px) 0 24px; border-radius: var(--over) var(--over) 0 0; font-size: var(--t-small); font-weight: 720; line-height: 1.12; letter-spacing: -.035em; text-decoration: none; transition: translate var(--m-expressive-fast-spatial-duration) var(--m-expressive-fast-spatial); }
li:first-child a { padding-left: var(--gut); }
a[data-sheet="ink"] { color: var(--sheet-on-ink); }
/* Its foot is long enough to rise without showing what is under it. */
a:not(.go)::after { position: absolute; inset: 100% 0 auto; height: 40px; background: inherit; content: ""; }
a:not(.go) { position: relative; }
a:not(.go):hover { translate: 0 -14px; }
a:not(.go):active { translate: 0 -6px; }
a:not(.go):focus-visible { outline-offset: -14px; }
@media (width < 1000px) { .words { grid-template-columns: minmax(0, 1fr); } }
@media (width < 760px) {
  ul { display: block; margin: 0; }
  li, li:first-child { margin: 0 0 calc(-1 * var(--over)); }
  a:not(.go) { height: auto; padding: 20px var(--gut) calc(20px + var(--over)); }
  a:not(.go):hover { translate: none; }
  li:last-child { margin: 0; }
}
</style>
