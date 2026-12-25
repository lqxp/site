<script setup lang="ts">
definePageMeta({ sheet: 'gold', lit: true })
const { w, to } = useWords()
usePage(() => w.value.download.page[0]!, () => w.value.download.page[1]!)
const looks = [['lit', 'blue'], ['deep', 'green'], ['lit', 'red'], ['deep', 'blue']]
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
    <section v-if="releaseState === 'alpha'" class="act enter deep" data-sheet="ink">
      <ol><li v-for="step in w.download.steps" :key="step" class="big">{{ step }}</li></ol>
    </section>
    <section v-for="({ name, facts }, i) in w.download.places" :key="name" class="act place" :class="looks[i]![0]" :data-sheet="looks[i]![1]">
      <div class="name"><h2>{{ name }}</h2><p>{{ w.download.state[releaseState] }}</p><p v-if="i" class="sizes">{{ w.download.sizes }}</p></div>
      <dl><div v-for="[what, how] in facts" :key="what"><dt>{{ what }}</dt><dd>{{ how }}</dd></div></dl>
    </section>
    <section class="act check lit" data-sheet="gold">
      <h2 class="big"><Lines :of="w.download.check" /></h2>
      <p class="say">{{ w.download.checkText }}</p>
      <div class="commands"><div v-for="[where, command] in w.download.commands" :key="where"><p>{{ where }}</p><pre tabindex="0"><code>{{ command }}</code></pre></div></div>
      <p class="say">{{ w.download.differs }}</p>
    </section>
    <section class="act self deep" data-sheet="green">
      <h2 class="big"><Lines :of="w.download.self" /></h2>
      <p class="say">{{ w.download.selfText }}</p>
      <dl><div v-for="[what, how] in w.download.selfFacts" :key="what"><dt>{{ what }}</dt><dd>{{ how }}</dd></div></dl>
      <p class="end"><NuxtLink class="also" :to="to(w.download.more[1]!)">{{ w.download.more[0] }}</NuxtLink></p>
    </section>
  </div>
</template>

<style scoped>
.first { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 22em); gap: 32px 48px; align-items: end; padding-top: clamp(36px, 7vw, 140px); }
.enter { color: var(--sheet-on-ink); }
ol { margin: 0; padding: 0; list-style: none; }
ol .big { max-width: 15em; font-size: clamp(min(2.2rem, 11vw), 5.2vw, 6.6rem); line-height: 1.04; }
ol .big + .big { margin-top: .55em; }
.place { display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 6fr); gap: 32px 48px; padding-top: clamp(48px, 5.4vw, 108px); }
.name h2 { font-size: clamp(min(3.4rem, 16.5vw), 8.6vw, 11rem); font-weight: 720; line-height: .95; letter-spacing: -.05em; }
.name p { margin-top: 1em; font-size: clamp(1.2rem, 1.7vw, 2rem); font-weight: 620; }
.name .sizes { max-width: 20em; margin-top: .5em; font-size: clamp(1.1rem, 1.3vw, 1.5rem); font-weight: 520; }
.name { position: sticky; top: 40px; align-self: start; }
dl { margin: 0; }
.place dl { display: grid; gap: clamp(24px, 2.4vw, 48px); }
dt { font-size: clamp(min(1.6rem, 10vw), 2.5vw, 3.2rem); font-weight: 700; line-height: 1.1; letter-spacing: -.03em; }
dd { margin: .4em 0 0; max-width: 30em; font-size: clamp(1.15rem, 1.5vw, 1.8rem); font-weight: 540; line-height: 1.4; text-wrap: pretty; }
.check .say { margin-top: 1.1em; max-width: 32em; }
.commands { display: grid; gap: 8px; margin: clamp(32px, 4vw, 80px) calc(-1 * var(--gut)) 0; }
.commands > div { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 4px 48px; align-items: baseline; padding: clamp(18px, 2vw, 40px) var(--gut); background: var(--_strong); }
.commands p { font-size: clamp(1.15rem, 1.5vw, 1.8rem); font-weight: 560; }
pre { overflow-x: auto; margin: 0; }
code { font-family: var(--mono); font-size: clamp(1.25rem, 2.9vw, 3.6rem); font-weight: 600; letter-spacing: -.045em; }
.self { padding-inline: 0; }
.self h2, .self .say, .end { padding-inline: var(--gut); }
.self dl { margin-top: clamp(40px, 5vw, 100px); }
.self dl div { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 6px 48px; align-items: baseline; padding: clamp(20px, 2.2vw, 44px) var(--gut); background: var(--_soft); }
.self dl div:nth-child(even) { background: var(--_strong); }
.self dt { font-size: clamp(min(2rem, 10vw), 4.2vw, 5.4rem); line-height: 1.04; }
.self dd { margin: 0; }
.self .say { margin-top: 1.1em; }
.end { margin-top: 2em; font-size: clamp(1.1rem, 1.3vw, 1.5rem); font-weight: 560; }
@media (width < 1000px) {
  .first, .place, .commands > div, .self dl div { grid-template-columns: minmax(0, 1fr); }
  .name { position: static; }
}
</style>
