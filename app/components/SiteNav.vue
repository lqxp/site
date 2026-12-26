<script setup lang="ts">
import MaterialSymbol from '~/qx/ui/icons/MaterialSymbol.vue'
import { menu, palette } from '~/qx/ui/icons/symbols'

const { w, to, others } = useWords()
const route = useRoute()
// A page that opens on a drawing begins in its colour.
const tint = computed(() => { const scene = sceneOf(String(route.params.id)); return scene && scenes[scene][0]![0] })
</script>

<template>
  <header class="nav" :class="{ lit: route.meta.lit }" :data-sheet="tint ? undefined : route.meta.sheet ?? 'blue'" :data-tint="tint">
    <NuxtLink :to="to('/')" class="mark"><img src="/app-icon.svg" alt="" width="36" height="36">QxChat</NuxtLink>
    <nav :aria-label="w.nav.menu">
      <NuxtLink :to="to('/wiki')">{{ w.nav.handbook }}</NuxtLink>
      <NuxtLink :to="to('/security')">{{ w.nav.security }}</NuxtLink>
      <a :href="links.github" rel="noopener">{{ w.nav.code }}</a>
    </nav>
    <!-- With more than two languages, the footer's list. -->
    <a v-if="others.length > 1" class="lang" href="#languages">{{ w.nav.languages }}</a>
    <NuxtLink v-else class="lang" :to="others[0]!.to" :hreflang="others[0]!.lang" :lang="others[0]!.lang">{{ others[0]!.name }}</NuxtLink>
    <details class="menu">
      <summary :aria-label="w.nav.menu"><MaterialSymbol :icon="menu" /></summary>
      <nav :aria-label="w.nav.menu">
        <NuxtLink :to="to('/wiki')">{{ w.nav.handbook }}</NuxtLink>
        <NuxtLink :to="to('/security')">{{ w.nav.security }}</NuxtLink>
        <NuxtLink v-for="[label, page] in w.foot.links.slice(0, 3)" :key="page" :to="to(page!)">{{ label }}</NuxtLink>
        <a :href="links.github" rel="noopener">{{ w.nav.code }}</a>
      </nav>
    </details>
    <button type="button" class="theme" data-theme-switch :aria-label="w.nav.theme"><MaterialSymbol :icon="palette" /></button>
  </header>
</template>

<style scoped>
.nav { position: sticky; z-index: 5; top: 0; transition: translate .25s; display: flex; flex-wrap: wrap; align-items: center; gap: 4px; min-height: 64px; padding: 8px calc(var(--gut) - 14px) 8px var(--gut); font-size: 1rem; font-weight: 620; }
/* Reading down hides it, going up brings it back (public/site.js). */
:root[data-nav="away"] .nav:not(:focus-within, :has([open])) { translate: 0 -100%; }
nav { display: flex; margin-left: auto; }
a { display: inline-flex; align-items: center; min-height: 44px; padding-inline: 14px; border-radius: 24px; text-decoration: none; }
a:not(.mark):hover, .theme:hover { background: var(--_strong); }
a:not(.mark):active, .theme:active { background: var(--_soft); }
a[aria-current="page"]:not(.mark) { background: var(--_strong); }
.mark { gap: 10px; padding: 0; font-size: 1.25rem; font-weight: 720; letter-spacing: -.02em; }
.theme { display: grid; place-items: center; width: 44px; height: 44px; border: 0; border-radius: 24px; background: none; cursor: pointer; }
:root:not(.js) .theme { display: none; }
@media (prefers-reduced-motion: reduce) { .nav { transition: none; } }
.menu { display: none; background: inherit; }
.menu::details-content { background: inherit; }
@media (width < 760px) {
  .nav > nav { display: none; }
  .lang { margin-left: auto; }
  .menu { display: block; order: 1; }
  summary { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 24px; list-style: none; cursor: pointer; }
  summary::-webkit-details-marker { display: none; }
  [open] > summary { background: var(--_strong); }
  .menu nav { position: absolute; inset: 100% 0 auto; display: grid; padding: 8px calc(var(--gut) - 14px) 24px; border-radius: 0 0 var(--over) var(--over); background: inherit; font-size: 1.375rem; font-weight: 700; }
  .menu a { min-height: 52px; }
}
</style>
