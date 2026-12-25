<script setup lang="ts">
/** The first drawing of the handbook, alive: the reader's sentence goes to Léo. Then the six pages that move. */
const { lang, w, to } = useWords()
const scene = computed(() => readScene('message', lang.value))
const places = computed(() => scene.value.moments.map((m, n) => ({ ...m, n })).filter((m, n, all) => !n || m.colour !== all[n - 1]!.colour))
useHead({ script: [{ src: '/scenes/message.js', type: 'module', defer: true }] })
</script>

<template>
  <section class="act moves scene alone" data-tint="blue" :data-words="JSON.stringify(scene.data)">
    <div class="ruler" />
    <div class="play">
      <div class="say-it">
        <h2 class="big">{{ w.moves.title }}</h2>
        <p class="say">{{ w.moves.text }}</p>
        <ol class="steps"><li v-for="(m, n) in scene.moments" :key="n" :class="{ now: !n }" :data-text="m.texts[0]!.template">{{ m.texts[0]!.text }}</li></ol>
        <p class="do"><button type="button" class="go" :data-send="w.moves.send" :data-stop="w.moves.stop" :data-on="w.moves.on" :data-again="w.moves.again">{{ w.moves.send }}</button><NuxtLink class="also" :to="to('/wiki/envelope')">{{ w.moves.more }}</NuxtLink></p>
      </div>
      <div class="view">
        <div v-for="p in places" :key="p.n" class="place" :data-tint="p.colour" :style="{ '--n': p.n }" aria-hidden="true"><div v-if="!p.bare" class="panel" /></div>
        <div class="art" aria-hidden="true"><canvas /></div>
      </div>
    </div>
    <h2 class="big six">{{ w.moves.six.join(' ') }}</h2>
    <SceneWays />
  </section>
</template>

<style src="~/assets/scene.css"></style>
<style scoped>
.moves { z-index: 1; padding: 0; overflow: clip; }
.play { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 8fr); gap: var(--col); padding: var(--pad) var(--gut) 0; }
.say-it { display: flex; flex-direction: column; padding-block: 10px; }
.say { margin-top: .8em; }
.go { border: 0; cursor: pointer; }
:root:not(.js) :is(.go, .play .say) { display: none; }
@media (width >= 1000px) { .view { margin-inline-end: -10px; } }
.view :deep(.label.change) { max-width: 70%; white-space: normal; }
/* Read one under the other; with the drawing, one at a time in the same place. */
.steps { margin: 24px 0 0; padding: 0; list-style: none; font-size: var(--t-small); font-weight: 700; line-height: 1.15; letter-spacing: -.02em; text-wrap: balance; }
:root:not(.js) .steps { font-size: var(--t-text); line-height: 1.5; letter-spacing: 0; }
.js .steps { display: grid; align-items: end; margin-top: auto; padding-top: 40px; }
.js .steps li { grid-area: 1 / 1; translate: 0 .35em; opacity: 0; transition: opacity .16s, translate var(--m-expressive-fast-spatial-duration) var(--m-expressive-fast-spatial); }
.js .steps li.now { translate: 0 0; opacity: 1; transition-delay: .12s; }
.js .play .view { position: relative; display: block; height: clamp(420px, 78svh, 560px); overflow: clip; border-radius: 36px; }
.js .play .place { position: absolute; display: block; inset: 0; height: auto; }
.place:not(:first-child) { visibility: hidden; }
.js .play .place .panel { position: absolute; inset: 10px; height: auto; border-radius: 26px; background: var(--s-surface); }
.six { padding: var(--pad) var(--gut) 20px; }
@media (width < 1000px) {
  .play { grid-template-columns: 1fr; gap: 0; padding-inline: 0; }
  .say-it { display: contents; }
  .say-it > * { margin-inline: var(--gut); }
  .js .play .view { order: 1; height: min(60svh, 110vw); min-height: 380px; margin-top: 20px; border-radius: 0; }
  .js .steps { order: 2; padding-top: 0; margin-top: 18px; min-height: 2.2em; align-items: start; }
  .do { order: 3; margin-top: 18px; }
}
@media (prefers-reduced-motion: reduce) { .js .steps li { transition: none; } }
</style>
