<script setup lang="ts">
// Served for any address that leads nowhere, so in every language at once.
definePageMeta({ sheet: 'red' })
useSeoMeta({ title: '404 · QxChat', robots: 'noindex' })
const colours = ['red', 'gold', 'green', 'blue', 'olive']
</script>

<template>
  <div>
    <section v-for="(lang, i) in languages" :key="lang" class="act" :class="{ lit: i % 2 }" :lang="lang" :data-sheet="colours[i]">
      <component :is="i ? 'h2' : 'h1'" class="huge"><Lines :of="words[lang].lost.title" /></component>
      <div><p class="say">{{ words[lang].lost.text }}</p><p class="do"><NuxtLink class="go" :to="localePath(lang, '/')">{{ words[lang].lost.go }}</NuxtLink></p></div>
    </section>
  </div>
</template>

<style scoped>
.act { display: grid; grid-template-columns: 7fr 5fr; gap: 32px 48px; align-items: end; }
@media (width < 1000px) { .act { grid-template-columns: 1fr; } }
</style>
