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
    <div class="who"><img src="/app-icon.svg" alt="" width="150" height="150"><h2>QxChat</h2><p class="say">{{ w.end.title[releaseState] }}</p></div>
    <NuxtLink v-for="way in ways" :key="way.to" class="way" :data-sheet="way.sheet" :to="way.to"><span>{{ way.label }}</span><MaterialSymbol :icon="chevronRight" /></NuxtLink>
  </section>
</template>

<style scoped>
.end { z-index: 6; display: grid; grid-template: repeat(3, 1fr) / 5fr 7fr; min-height: 420px; padding: 0 0 var(--over); overflow: clip; }
.who { grid-area: 1 / 1 / 4; display: grid; align-content: center; justify-items: center; padding: 40px 24px; text-align: center; }
.who img { width: clamp(120px, 11vw, 150px); height: auto; }
h2 { margin-top: .4em; font-size: var(--t-section); font-weight: 720; line-height: 1; letter-spacing: -.035em; }
.say { margin-top: .5em; }
.way { display: flex; grid-column: 2; align-items: center; justify-content: space-between; gap: 24px; margin-bottom: calc(-1 * var(--over)); padding: 0 var(--gut) var(--over) var(--col); border-radius: var(--over) 0 0 0; font-size: var(--t-show); font-weight: 720; line-height: 1; letter-spacing: -.035em; text-decoration: none; }
.way[data-sheet="ink"] { color: var(--sheet-on-ink); }
.way :deep(svg) { flex: none; width: 1em; height: 1em; transition: translate var(--m-expressive-fast-spatial-duration) var(--m-expressive-fast-spatial); }
.way:hover :deep(svg) { translate: .18em 0; }
.way:focus-visible { outline-offset: -20px; }
@media (width < 760px) {
  .end { display: block; }
  .who { padding-block: 56px 48px; }
  .way { margin: 0 0 calc(-1 * var(--over)); padding: 24px var(--gut) calc(24px + var(--over)); border-radius: var(--over) var(--over) 0 0; }
}
</style>
