<script setup lang="ts">
import MaterialSymbol from '~/qx/ui/icons/MaterialSymbol.vue'
import { chevronRight } from '~/qx/ui/icons/symbols'

const { w, to } = useWords()
const ways = computed(() => [
  { sheet: 'ink', to: links.discord, label: w.value.end.discord },
  { sheet: 'green', to: links.github, label: w.value.end.code },
  { sheet: 'gold', to: to('/wiki'), label: w.value.end.handbook },
])
</script>

<template>
  <section class="act end lit" data-sheet="blue">
    <div class="who"><img src="/app-icon.svg" alt="" width="300" height="300"><h2>QxChat</h2><p class="say">{{ w.end.title[releaseState] }}</p></div>
    <NuxtLink v-for="way in ways" :key="way.to" class="way" :data-sheet="way.sheet" :to="way.to"><span>{{ way.label }}</span><MaterialSymbol :icon="chevronRight" /></NuxtLink>
  </section>
</template>

<style scoped>
.end { z-index: 6; display: grid; grid-template: repeat(3, 1fr) / 5fr 7fr; min-height: max(48vw, 560px); padding: 0 0 var(--over); overflow: clip; }
.who { grid-area: 1 / 1 / 4; display: grid; align-content: center; justify-items: center; padding: 40px 24px; text-align: center; }
.who img { width: clamp(150px, 19vw, 360px); height: auto; }
h2 { margin-top: .3em; font-size: clamp(min(2.6rem, 13vw), 5vw, 6.4rem); font-weight: 720; line-height: 1; letter-spacing: -.035em; }
.say { margin-top: .7em; }
.way { display: flex; grid-column: 2; align-items: center; justify-content: space-between; gap: 24px; margin-bottom: calc(-1 * var(--over)); padding: 0 var(--gut) var(--over) 3.6vw; border-radius: var(--over) 0 0 0; font-size: clamp(min(2rem, 10vw), 4.6vw, 6rem); font-weight: 720; line-height: 1; letter-spacing: -.035em; text-decoration: none; }
.way[data-sheet="ink"] { color: var(--sheet-on-ink); }
.way :deep(svg) { flex: none; width: 1em; height: 1em; transition: translate var(--m-expressive-fast-spatial-duration) var(--m-expressive-fast-spatial); }
.way:hover :deep(svg) { translate: .18em 0; }
.way:focus-visible { outline-offset: -20px; }
@media (width < 760px) {
  .end { display: block; }
  .who { padding-block: 72px 56px; }
  .way { margin: 0 0 calc(-1 * var(--over)); padding: 30px var(--gut) calc(30px + var(--over)); border-radius: var(--over) var(--over) 0 0; }
}
</style>
