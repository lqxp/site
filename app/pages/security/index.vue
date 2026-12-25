<script setup lang="ts">
definePageMeta({ sheet: 'green' })
const { w, to } = useWords()
usePage(() => w.value.security.page[0]!, () => w.value.security.page[1]!)
</script>

<template>
  <div>
    <section class="act kept" data-sheet="green">
      <h1 class="huge"><Lines :of="w.security.title" /></h1>
      <p class="say">{{ w.security.text }}</p>
      <dl class="bands"><div v-for="[what, how, page, where] in w.security.kept" :key="what"><dt>{{ what }}</dt><dd>{{ how }} <NuxtLink :to="to(where!)">{{ page }}</NuxtLink></dd></div></dl>
    </section>
    <section class="act server deep" data-sheet="ink">
      <h2 class="big"><Lines :of="w.security.server" /></h2>
      <div class="views">
        <div v-for="([title, seen], i) in [w.security.sees, w.security.blind]" :key="i" :class="i ? 'deep' : 'lit'" :data-sheet="i ? 'blue' : 'gold'">
          <h3>{{ title }}</h3>
          <ul><li v-for="thing in seen" :key="thing">{{ thing }}</li></ul>
        </div>
      </div>
    </section>
    <section class="act trust deep" data-sheet="blue"><p class="say">{{ w.security.trust }}</p></section>
    <section class="act check lit" data-sheet="green">
      <h2 class="big"><Lines :of="w.security.check" /></h2>
      <dl class="bands"><div v-for="[what, how, page, where] in w.security.ways" :key="what"><dt>{{ what }}</dt><dd>{{ how }} <NuxtLink :to="to(where!)">{{ page }}</NuxtLink></dd></div></dl>
    </section>
    <section class="act open lit" data-sheet="red">
      <h2 class="big"><Lines :of="w.security.open" /></h2>
      <dl><div v-for="[what, why] in w.security.not" :key="what"><dt>{{ what }}</dt><dd>{{ why }}</dd></div></dl>
    </section>
    <section class="act audit deep" data-sheet="ink">
      <h2 class="big"><Lines :of="w.security.audit" /></h2>
      <p class="say">{{ w.security.auditText }}</p>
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
.kept { padding: var(--top) 0 var(--over); }
.kept h1, .kept > .say, .check h2 { margin-inline: var(--gut); }
.kept > .say { margin-top: 1.1em; }
dl { margin: 0; }
dt { font-weight: 700; line-height: 1.1; letter-spacing: -.03em; }
dd { margin: 0; font-weight: 520; line-height: 1.45; text-wrap: pretty; }
.bands { margin-top: 40px; }
.bands div { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 8px 48px; align-items: baseline; padding: var(--row) var(--gut) 8px; background: var(--_soft); }
.bands div:nth-child(even) { background: var(--_strong); }
.bands dt { font-size: var(--t-small); line-height: 1.15; text-wrap: balance; }
.bands a { display: flex; align-items: center; width: fit-content; min-height: 48px; font-size: .9em; text-decoration-color: color-mix(in srgb, currentColor 45%, transparent); text-underline-offset: .22em; }
.bands a:hover { text-decoration-color: currentColor; }
.server, .audit { color: var(--sheet-on-ink); }
.server { padding: var(--pad) 0 0; }
.server h2 { padding-inline: var(--gut); }
/* Two surfaces that hold each other, what is hidden is the larger. */
.views { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); margin-top: 40px; }
.views > div { padding: 36px var(--gut) calc(var(--over) * 2 + 32px) var(--col); border-radius: var(--over) var(--over) 0 0; }
.views > div:first-child { margin-top: 56px; padding-inline: var(--gut) calc(var(--over) + 24px); }
.views > div + div { margin-left: calc(-1 * var(--over)); }
.views h3 { font-size: var(--t-show); font-weight: 720; line-height: 1.1; letter-spacing: -.03em; }
ul { margin: 1.4em 0 0; padding: 0; list-style: none; }
li { font-weight: 560; line-height: 1.35; }
li + li { margin-top: .6em; }
.trust { padding-block: 32px calc(var(--over) + 56px); }
.trust .say { max-width: 34em; }
.check { padding-inline: 0; padding-bottom: var(--over); }
.open { display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: 32px clamp(48px, 6vw, 96px); align-items: start; }
.open h2 { position: sticky; top: 48px; }
.open dl { display: grid; gap: 24px; }
.open dt { font-size: var(--t-small); }
.open dd { max-width: 27em; margin-top: .4em; }
.audit .say { margin-top: 1em; }
.report { display: grid; grid-template-columns: 7fr 5fr; gap: 40px 48px; align-items: end; }
@media (width < 1000px) { .open, .report, .bands div { grid-template-columns: minmax(0, 1fr); } .open h2 { position: static; } }
@media (width < 760px) {
  .views { grid-template-columns: minmax(0, 1fr); }
  .views > div, .views > div:first-child { padding-inline: var(--gut); }
  .views > div:first-child { margin-top: 0; }
  .views > div + div { margin: calc(-1 * var(--over)) 0 0; }
}
</style>
