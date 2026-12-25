<script setup lang="ts">
definePageMeta({ sheet: 'gold', lit: true })
const { w, to } = useWords()
usePage(() => w.value.about.page[0]!, () => w.value.about.page[1]!)
</script>

<template>
  <div>
    <section class="act first lit" data-sheet="gold">
      <h1 class="huge"><Lines :of="w.about.title" /></h1>
      <div><p class="say">{{ w.about.text }}</p><p class="say help">{{ w.about.help }}</p></div>
    </section>
    <section class="people lit" data-sheet="gold">
      <div v-for="([name, role], i) in w.about.people" :key="name" :class="i ? 'lit' : 'deep'" :data-sheet="i ? 'green' : 'blue'"><h2>{{ name }}</h2><p>{{ role }}</p></div>
    </section>
    <section class="act why deep" data-sheet="ink">
      <p v-for="line in w.about.why" :key="line" class="big">{{ line }}</p>
      <p class="more"><NuxtLink :to="to(w.about.more[1]!)">{{ w.about.more[0] }}</NuxtLink></p>
    </section>
    <section class="act refuse" data-sheet="red">
      <h2 class="huge"><Lines :of="w.about.refuse" /></h2>
      <dl><div v-for="[what, why] in w.about.never" :key="what"><dt>{{ what }}</dt><dd>{{ why }}</dd></div></dl>
    </section>
    <section class="act free lit" data-sheet="blue">
      <h2 class="big"><Lines :of="w.about.free" /></h2>
      <div><p class="say">{{ w.about.freeText }}</p><p class="do"><NuxtLink class="go" :to="to('/contribute')">{{ w.about.go }}</NuxtLink></p></div>
    </section>
  </div>
</template>

<style scoped>
.first { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 32px 48px; align-items: end; padding-top: var(--top); }
/* Two surfaces that hold each other: the main owner's is the larger. */
.people { position: relative; display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); margin-top: calc(-1 * var(--over)); }
.people > div { display: flex; flex-direction: column; justify-content: flex-end; min-height: 300px; padding: 40px var(--gut) calc(var(--over) + 40px); border-radius: var(--over) var(--over) 0 0; }
.people > div + div { margin: 72px 0 0 calc(-1 * var(--over)); padding-left: var(--col); min-height: 0; }
.people h2 { font-size: var(--t-home); font-weight: 720; line-height: 1; letter-spacing: -.045em; }
.people .lit h2 { font-size: var(--t-page); }
.people p { margin-top: .5em; font-size: var(--t-lead); font-weight: 600; }
.why { color: var(--sheet-on-ink); }
.why .big { max-width: 20em; line-height: 1.14; }
.why .big + .big { margin-top: .55em; }
.more { margin-top: 1.6em; }
.refuse { padding-inline: 0; padding-bottom: var(--over); }
.refuse h2 { padding-inline: var(--gut); }
dl { margin: 40px 0 0; }
dl div { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 8px 48px; align-items: baseline; padding: var(--row) var(--gut); background: var(--_soft); }
dl div:nth-child(even) { background: var(--_strong); }
dt { font-size: var(--t-small); font-weight: 700; line-height: 1.15; text-wrap: balance; }
dd { margin: 0; font-weight: 520; line-height: 1.45; }
.free { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 32px 48px; align-items: end; }
.help { margin-top: .9em; }
@media (width < 1000px) { .first, .free, dl div { grid-template-columns: minmax(0, 1fr); } }
@media (width < 760px) {
  .people { grid-template-columns: minmax(0, 1fr); }
  .people > div { min-height: 0; }
  .people > div + div { margin: calc(-1 * var(--over)) 0 0; padding-left: var(--gut); }
}
</style>
