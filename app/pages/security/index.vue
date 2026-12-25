<script setup lang="ts">
import MaterialSymbol from '~/qx/ui/icons/MaterialSymbol.vue'
import { add } from '~/qx/ui/icons/symbols'

definePageMeta({ sheet: 'green' })
const { w, to } = useWords()
usePage(() => w.value.security.page[0]!, () => w.value.security.page[1]!)
</script>

<template>
  <div>
    <section class="act kept" data-sheet="green">
      <h1 class="huge"><Lines :of="w.security.title" /></h1>
      <div class="layers">
        <details v-for="([what, how], i) in w.security.kept" :key="what" name="kept" :open="i === 0">
          <summary><h2>{{ what }}</h2><MaterialSymbol :icon="add" /></summary>
          <p class="say">{{ how }}</p>
        </details>
      </div>
    </section>
    <section class="act open lit" data-sheet="red">
      <h2 class="big"><Lines :of="w.security.open" /></h2>
      <dl><div v-for="[what, why] in w.security.not" :key="what"><dt>{{ what }}</dt><dd>{{ why }}</dd></div></dl>
    </section>
    <section class="act deep" data-sheet="ink">
      <h2 class="big ink"><Lines :of="w.security.audit" /></h2>
      <p class="say ink after">{{ w.security.auditText }}</p>
    </section>
    <section class="act report lit" data-sheet="blue">
      <h2 class="big"><Lines :of="w.security.report.title" /></h2>
      <div>
        <p class="say">{{ w.security.report.text }}</p>
        <p class="do"><a class="go" :href="links.mail">{{ w.security.report.go }}</a><NuxtLink class="also" :to="to('/security/report')">{{ w.security.report.rules }}</NuxtLink></p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.kept { padding: clamp(36px, 5vw, 96px) 0 var(--over); }
h1 { padding-inline: var(--gut); }
.layers { margin-top: clamp(48px, 6.4vw, 128px); }
details { background: var(--_strong); }
details:nth-child(even) { background: var(--_soft); }
summary { display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: clamp(18px, 2vw, 40px) var(--gut); cursor: pointer; list-style: none; }
summary::-webkit-details-marker { display: none; }
summary h2 { font-size: clamp(min(2rem, 10vw), 5.2vw, 6.6rem); font-weight: 700; line-height: 1.08; letter-spacing: -.035em; }
summary :deep(svg) { flex: none; width: clamp(36px, 4.2vw, 80px); height: auto; transition: rotate var(--m-expressive-fast-spatial-duration) var(--m-expressive-fast-spatial); }
details[open] summary :deep(svg) { rotate: 45deg; }
summary:hover { background: color-mix(in srgb, var(--_ink) 8%, transparent); }
summary:active { background: color-mix(in srgb, var(--_ink) 14%, transparent); }
summary:focus-visible { outline-offset: -8px; }
details .say { padding: 0 var(--gut) clamp(28px, 3.2vw, 60px); }
.open { display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: 48px clamp(48px, 6vw, 120px); align-items: start; }
.open h2 { position: sticky; top: 48px; }
dl { display: grid; gap: clamp(28px, 3.4vw, 64px); margin: 0; }
dt { font-size: clamp(min(1.7rem, 13.6vw), 3vw, 3.8rem); font-weight: 700; line-height: 1.1; letter-spacing: -.03em; }
dd { max-width: 27em; margin: .4em 0 0; font-size: clamp(1.15rem, 1.5vw, 1.7rem); font-weight: 520; line-height: 1.4; }
.ink { color: var(--sheet-on-ink); }
.after { margin-top: 1em; }
.report { display: grid; grid-template-columns: 7fr 5fr; gap: 40px 48px; align-items: end; }
@media (width < 1000px) { .open, .report { grid-template-columns: 1fr; } .open h2 { position: static; } }
</style>
