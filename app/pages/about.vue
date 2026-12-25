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
.first { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 32px 48px; align-items: end; padding-top: clamp(36px, 5vw, 96px); }
/* Two surfaces that hold each other: the main owner's is the larger. */
.people { position: relative; display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); margin-top: calc(-1 * var(--over)); }
.people > div { display: flex; flex-direction: column; justify-content: flex-end; min-height: clamp(300px, 38vw, 760px); padding: 48px var(--gut) calc(var(--over) + clamp(36px, 4vw, 80px)); border-radius: var(--over) var(--over) 0 0; }
.people > div + div { margin: clamp(56px, 8vw, 160px) 0 0 calc(-1 * var(--over)); }
.people h2 { font-size: clamp(min(3.6rem, 18vw), 13vw, 17rem); font-weight: 720; line-height: .95; letter-spacing: -.055em; }
.people .lit h2 { font-size: clamp(min(3.2rem, 16vw), 9.6vw, 12.4rem); }
.people p { margin-top: .7em; font-size: clamp(1.2rem, 1.7vw, 2rem); font-weight: 600; }
.why { color: var(--sheet-on-ink); }
.why .big { max-width: 15em; font-size: clamp(min(2.4rem, 12vw), 5.6vw, 7.2rem); line-height: 1.04; }
.why .big + .big { margin-top: .55em; }
.more { margin-top: 2em; font-size: clamp(1.1rem, 1.4vw, 1.6rem); font-weight: 620; }
.more a { display: inline-flex; align-items: center; min-height: 48px; text-decoration-thickness: 2px; text-underline-offset: .22em; }
.refuse { padding-inline: 0; padding-bottom: var(--over); }
.refuse h2 { padding-inline: var(--gut); }
dl { margin: clamp(40px, 5vw, 100px) 0 0; }
dl div { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 8px 48px; align-items: baseline; padding: clamp(20px, 2.2vw, 44px) var(--gut); background: var(--_soft); }
dl div:nth-child(even) { background: var(--_strong); }
dt { font-size: clamp(min(2rem, 10vw), 4.2vw, 5.4rem); font-weight: 700; line-height: 1.04; letter-spacing: -.036em; text-wrap: balance; }
dd { margin: 0; font-size: clamp(1.15rem, 1.5vw, 1.8rem); font-weight: 540; line-height: 1.38; }
.free { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 32px 48px; align-items: end; }
.help { margin-top: .9em; }
@media (width < 1000px) { .first, .free, dl div { grid-template-columns: minmax(0, 1fr); } }
@media (width < 760px) {
  .people { grid-template-columns: minmax(0, 1fr); }
  .people > div { min-height: 230px; }
  .people > div + div { margin: calc(-1 * var(--over)) 0 0; min-height: 210px; }
  .people h2, .people .lit h2 { font-size: 20vw; }
}
</style>
