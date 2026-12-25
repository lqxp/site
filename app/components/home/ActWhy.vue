<script setup lang="ts">
const { w } = useWords()
</script>

<template>
  <section class="act why deep" data-sheet="ink">
    <h2>{{ w.why.title }}</h2>
    <p class="big"><span v-for="line in w.why.text" :key="line">{{ line }} </span></p>
    <footer><p><strong>kisakay</strong><strong>Snayz</strong></p><p>{{ w.why.thanks }}</p><p>{{ w.why.audit }}</p></footer>
  </section>
</template>

<style scoped>
.why { z-index: 5; color: var(--sheet-on-ink); }
h2 { font-size: var(--t-lead); font-weight: 650; }
.big { margin-top: .4em; line-height: 1.14; }
.big span { display: block; }
footer { display: grid; grid-template-columns: auto 1fr minmax(0, 26em); gap: 24px 64px; align-items: last baseline; margin-top: clamp(36px, 4vw, 56px); font-weight: 520; line-height: 1.45; }
strong { display: block; font-size: var(--t-small); font-weight: 720; line-height: 1.2; letter-spacing: -.03em; }
@media (width < 1100px) { footer { grid-template-columns: 1fr; } }
</style>
