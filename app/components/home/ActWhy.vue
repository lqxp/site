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
h2 { font-size: clamp(1.2rem, 1.65vw, 1.85rem); font-weight: 650; }
.big { margin-top: .5em; font-size: clamp(min(2.7rem, 13.5vw), 5.8vw, 7.6rem); line-height: 1.06; }
.big span { display: block; }
footer { display: grid; grid-template-columns: auto 1fr minmax(0, 26em); gap: 24px 64px; align-items: last baseline; margin-top: clamp(48px, 6vw, 120px); font-size: clamp(1.125rem, 1.4vw, 1.6rem); font-weight: 540; line-height: 1.4; }
strong { display: block; font-size: clamp(min(1.6rem, 12.8vw), 2.4vw, 3rem); font-weight: 720; line-height: 1.12; letter-spacing: -.03em; }
@media (width < 1100px) { footer { grid-template-columns: 1fr; } }
</style>
