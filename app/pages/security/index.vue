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
.kept { padding: clamp(36px, 5vw, 96px) 0 var(--over); }
.kept h1, .kept > .say, .check h2 { padding-inline: var(--gut); }
.kept > .say { margin-top: 1.1em; }
dl { margin: 0; }
dt { font-weight: 700; line-height: 1.1; letter-spacing: -.03em; }
dd { margin: 0; font-size: clamp(1.15rem, 1.5vw, 1.8rem); font-weight: 540; line-height: 1.4; text-wrap: pretty; }
.bands { margin-top: clamp(40px, 5vw, 100px); }
.bands div { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 8px 48px; align-items: baseline; padding: clamp(20px, 2.2vw, 44px) var(--gut) clamp(10px, 1.1vw, 22px); background: var(--_soft); }
.bands div:nth-child(even) { background: var(--_strong); }
.bands dt { font-size: clamp(min(2rem, 10vw), 4.6vw, 5.8rem); line-height: 1.04; letter-spacing: -.036em; text-wrap: balance; }
.bands a { display: flex; align-items: center; width: fit-content; min-height: 48px; font-size: .9em; text-decoration-color: color-mix(in srgb, currentColor 45%, transparent); text-underline-offset: .22em; }
.bands a:hover { text-decoration-color: currentColor; }
.server, .audit { color: var(--sheet-on-ink); }
.server { padding: clamp(56px, 6vw, 120px) 0 0; }
.server h2 { padding-inline: var(--gut); }
/* Two surfaces that hold each other, what is hidden is the larger. */
.views { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); margin-top: clamp(40px, 5vw, 100px); }
.views > div { padding: clamp(32px, 3.4vw, 68px) var(--gut) calc(var(--over) * 2 + clamp(24px, 3vw, 60px)); border-radius: var(--over) var(--over) 0 0; }
.views > div:first-child { margin-top: clamp(48px, 6vw, 120px); padding-right: calc(var(--over) + 40px); }
.views > div + div { margin-left: calc(-1 * var(--over)); }
.views h3 { font-size: clamp(min(2.5rem, 12.5vw), 5.4vw, 6.8rem); font-weight: 720; line-height: 1; letter-spacing: -.042em; }
ul { margin: 1.4em 0 0; padding: 0; list-style: none; }
li { font-size: clamp(1.25rem, 1.8vw, 2.2rem); font-weight: 600; line-height: 1.25; }
li + li { margin-top: .75em; }
.trust { padding-block: clamp(32px, 3.4vw, 68px) calc(var(--over) + clamp(48px, 5vw, 96px)); }
.trust .say { max-width: 34em; }
.check { padding-inline: 0; padding-bottom: var(--over); }
.open { display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: 48px clamp(48px, 6vw, 120px); align-items: start; }
.open h2 { position: sticky; top: 48px; }
.open dl { display: grid; gap: clamp(28px, 3.4vw, 64px); }
.open dt { font-size: clamp(min(1.7rem, 13.6vw), 3vw, 3.8rem); }
.open dd { max-width: 27em; margin-top: .4em; }
.audit .say { margin-top: 1em; }
.report { display: grid; grid-template-columns: 7fr 5fr; gap: 40px 48px; align-items: end; }
@media (width < 1000px) { .open, .report, .bands div { grid-template-columns: minmax(0, 1fr); } .open h2 { position: static; } }
@media (width < 760px) {
  .views { grid-template-columns: minmax(0, 1fr); }
  .views > div:first-child { margin-top: 0; }
  .views > div + div { margin: calc(-1 * var(--over)) 0 0; }
}
</style>
