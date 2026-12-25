<script setup lang="ts">
const { lang, w } = useWords()
useHead({ htmlAttrs: { lang } })
</script>

<template>
  <div>
    <a class="skip" href="#main">{{ w.nav.skip }}</a>
    <SiteNav />
    <main id="main" tabindex="-1"><slot /></main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.skip { position: absolute; z-index: 9; left: 16px; top: -100px; padding: 14px 20px; border-radius: 26px; background: var(--sheet-ink); color: var(--sheet-on-ink); font-weight: 700; }
.skip:focus { top: 16px; }
main { outline: none; }
</style>
