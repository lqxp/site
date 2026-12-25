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
.words { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 32px 48px; align-items: end; align-self: center; padding: clamp(36px, 4vw, 80px) var(--gut) clamp(48px, 5vw, 96px); }
h1 { font-size: clamp(min(4.6rem, 23vw), 17vw, 23rem); }
/* A pile seen from the front: each sheet stands higher than the one before and lies over its edge. */
ul { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); align-items: end; margin: 0 calc(-1 * var(--over)) 0 0; padding: 0; list-style: none; }
li { margin-left: calc(-1 * var(--over)); }
li:first-child { margin: 0; }
a:not(.go) { display: block; height: calc(clamp(150px, 13vw, 260px) + var(--i) * 3.4vw); padding: clamp(24px, 2.4vw, 48px) calc(var(--over) + 12px) 0 clamp(24px, 2.6vw, 52px); border-radius: var(--over) var(--over) 0 0; font-size: clamp(1.5rem, 2.7vw, 3.5rem); font-weight: 720; line-height: 1.02; letter-spacing: -.035em; text-decoration: none; transition: translate var(--m-expressive-fast-spatial-duration) var(--m-expressive-fast-spatial); }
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
  a:not(.go) { height: auto; padding: 24px var(--gut) calc(24px + var(--over)); font-size: 1.75rem; }
  a:not(.go):hover { translate: none; }
  li:last-child { margin: 0; }
}
</style>
