<script setup lang="ts">
const { w, to, others } = useWords()
</script>

<template>
  <footer>
    <nav :aria-label="w.nav.menu">
      <NuxtLink :to="to('/wiki')">{{ w.nav.handbook }}</NuxtLink>
      <NuxtLink :to="to('/security')">{{ w.nav.security }}</NuxtLink>
      <NuxtLink v-for="[label, page] in w.foot.links" :key="page" :to="to(page!)">{{ label }}</NuxtLink>
      <a :href="links.github" rel="noopener">GitHub</a>
    </nav>
    <nav id="languages" :aria-label="w.nav.languages"><NuxtLink v-for="other in others" :key="other.lang" :to="other.to" :hreflang="other.lang" :lang="other.lang">{{ other.name }}</NuxtLink></nav>
    <p>{{ w.foot.note }}</p>
  </footer>
</template>

<style scoped>
footer { position: relative; z-index: 7; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 48px; margin-top: calc(-1 * var(--over)); padding: 28px var(--gut); border-radius: var(--over) var(--over) 0 0; background: var(--c-surface-container); font-size: var(--t-note); font-weight: 550; }
nav { display: flex; flex-wrap: wrap; margin-inline-start: -12px; }
a { display: inline-flex; align-items: center; min-height: 44px; padding-inline: 12px; border-radius: 24px; text-decoration: none; }
a:active { background: var(--c-surface-container-high); }
a:hover { background: var(--c-surface-container-highest); }
nav:first-child { flex-basis: 100%; }
p { order: -1; }
nav:first-child { order: -2; }
p { color: var(--c-on-surface-variant); }
</style>
