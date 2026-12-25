<script setup lang="ts">
definePageMeta({ sheet: 'gold', lit: true })
const { w } = useWords()
usePage(() => w.value.download.page[0]!, () => w.value.download.page[1]!)
const colours = ['ink', 'green', 'blue']
const places = ['rose', 'green', 'blue', 'gold']
const go = releaseState === 'alpha' ? links.discord : `${links.appRepo}/releases`
</script>

<template>
  <div>
    <section class="act first lit" data-sheet="gold">
      <h1 class="huge"><Lines :of="w.download.title[releaseState]" /></h1>
      <div>
        <p class="say">{{ w.download.text[releaseState] }}</p>
        <p class="do"><a class="go" :href="go" rel="noopener">{{ w.download.go[releaseState] }}</a></p>
      </div>
    </section>
    <ol v-if="releaseState === 'alpha'">
      <li v-for="([what, how], i) in w.download.steps" :key="what" :class="i === 1 ? 'lit' : 'deep'" :data-sheet="colours[i]">
        <span class="number" aria-hidden="true">{{ i + 1 }}</span>
        <div><h2>{{ what }}</h2><p class="say">{{ how }}</p></div>
      </li>
    </ol>
    <section class="act where deep">
      <h2 class="big"><Lines :of="w.download.where" /></h2>
      <ul><li v-for="(place, i) in w.download.places" :key="place" class="lit" :data-sheet="places[i] === 'rose' ? 'red' : places[i]">{{ place }}</li></ul>
      <p class="say">{{ w.download.note }}</p>
    </section>
  </div>
</template>

<style scoped>
.first { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 22em); gap: 32px 48px; align-items: end; padding-top: clamp(36px, 7vw, 140px); }
ol { position: relative; margin: calc(-1 * var(--over)) 0 0; padding: 0; list-style: none; }
ol li { position: relative; display: grid; grid-template-columns: 5fr 7fr; gap: 0 48px; align-items: center; margin-bottom: calc(-1 * var(--over)); padding: 0 var(--gut) var(--over); overflow: clip; border-radius: var(--over) var(--over) 0 0; }
li[data-sheet="ink"] { color: var(--sheet-on-ink); }
/* The figure stands on the next surface, which covers its foot. */
.number { align-self: end; font-size: clamp(min(11rem, 55vw), 29vw, 34rem); font-weight: 720; line-height: .74; letter-spacing: -.06em; margin-bottom: -.07em; padding-top: .12em; }
ol h2 { font-size: clamp(min(2.3rem, 11.5vw), 5vw, 6.4rem); font-weight: 720; line-height: 1; letter-spacing: -.038em; text-wrap: balance; }
ol .say { margin-top: .7em; }
.where { margin-top: 0; background: var(--c-surface); }
.where ul { display: flex; flex-wrap: wrap; gap: clamp(8px, .9vw, 16px); margin: clamp(40px, 5vw, 96px) 0; padding: 0; list-style: none; }
.where li { flex: 1 1 40%; padding: clamp(18px, 2.6vw, 52px) clamp(24px, 3.4vw, 68px); border-radius: clamp(28px, 3vw, 56px); font-size: clamp(min(2.4rem, 12vw), 6vw, 7.6rem); font-weight: 720; line-height: 1; letter-spacing: -.04em; text-align: center; }
@media (width < 1000px) { .first { grid-template-columns: 1fr; } }
@media (width < 760px) {
  ol li { grid-template-columns: minmax(0, 1fr) auto; gap: 16px; padding-top: 36px; }
  ol li > div { grid-area: 1 / 1; padding-bottom: 36px; }
  .number { font-size: 11rem; padding: 0; }
}
</style>
