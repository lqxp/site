<script setup lang="ts">
const { w } = useWords()
</script>

<template>
  <section class="act server deep" data-sheet="blue">
    <h2 class="big">{{ w.server.title }}</h2>
    <dl><div v-for="[command, what] in w.server.lines" :key="command"><dt><code>qxp {{ command }}</code></dt><dd>{{ what }}</dd></div></dl>
  </section>
</template>

<style scoped>
.server { z-index: 4; display: grid; grid-template-columns: 5fr 7fr; gap: 48px; align-items: center; padding-inline-end: 0; }
dl { display: grid; gap: 4px; margin: 0; overflow: hidden; border-radius: var(--over) 0 0 var(--over); }
dl > div { display: flex; flex-direction: column-reverse; padding: clamp(14px, 1.7vw, 34px) clamp(24px, 3vw, 60px); background: var(--_strong); }
dt { font-family: var(--mono); font-size: clamp(min(1.9rem, 15.2vw), 4vw, 5rem); font-weight: 600; line-height: 1.2; letter-spacing: -.045em; }
dt code { font: inherit; }
dd { margin: 0; color: var(--_quiet); font-size: clamp(1.1rem, 1.4vw, 1.6rem); font-weight: 620; }
@media (width < 1100px) { .server { grid-template-columns: 1fr; } }
</style>
