<script setup lang="ts">
/** The first drawing of the handbook, alive: the reader's sentence goes to Léo. Then the six pages that move. */
const { lang, w, to } = useWords()
const scene = computed(() => readScene('message', lang.value))
const places = computed(() => scene.value.moments.map((m, n) => ({ ...m, n })).filter((m, n, all) => !n || m.colour !== all[n - 1]!.colour))
useHead({ script: [{ src: '/scenes/message.js', type: 'module', defer: true }] })
</script>

<template>
  <section class="act moves scene alone" data-tint="copper" :data-words="JSON.stringify(scene.data)">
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
.play { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); }
.say-it { display: flex; flex-direction: column; padding: clamp(48px, 6vw, 120px) clamp(24px, 3vw, 64px) clamp(40px, 4vw, 80px) var(--gut); }
.say-it .big { font-size: clamp(min(2.9rem, 14.5vw), 6.6vw, 8.4rem); }
.say { margin-top: 1em; }
.go { border: 0; cursor: pointer; }
:root:not(.js) :is(.go, .play .say) { display: none; }
.view :deep(.label.change) { max-width: 70%; white-space: normal; }
/* Read one under the other; with the drawing, one at a time in the same place. */
.steps { margin: 32px 0 0; padding: 0; list-style: none; font-size: clamp(min(1.5rem, 12vw), 2.5vw, 3.2rem); font-weight: 700; line-height: 1.08; letter-spacing: -.025em; text-wrap: balance; }
:root:not(.js) .steps { font-size: 1.25rem; line-height: 1.5; letter-spacing: 0; }
.js .steps { display: grid; align-items: end; margin-top: auto; padding-top: 40px; }
.js .steps li { grid-area: 1 / 1; translate: 0 .35em; opacity: 0; transition: opacity .16s, translate var(--m-expressive-fast-spatial-duration) var(--m-expressive-fast-spatial); }
.js .steps li.now { translate: 0 0; opacity: 1; transition-delay: .12s; }
.js .play .view { position: relative; display: block; height: min(88svh, 62vw); min-height: 560px; overflow: clip; border-radius: var(--over) var(--over) 0 var(--over); }
.js .play .place { position: absolute; display: block; inset: 0; height: auto; }
.place:not(:first-child) { visibility: hidden; }
.js .play .place .panel { position: absolute; inset: 14px; border-radius: 36px; background: var(--s-surface); }
.six { padding: clamp(56px, 6vw, 120px) var(--gut) clamp(32px, 3.6vw, 72px); }
@media (width < 1000px) {
  .play { grid-template-columns: 1fr; }
  .say-it { display: contents; }
  .say-it > * { margin-inline: var(--gut); }
  .say-it h2 { margin-top: 56px; }
  .js .play .view { order: 1; height: min(66svh, 130vw); min-height: 420px; margin-top: 24px; border-radius: 0; }
  .js .steps { order: 2; padding-top: 0; margin-top: 18px; min-height: 2.2em; align-items: start; }
  .do { order: 3; margin-top: 18px; }
}
@media (width < 760px) { .js .play .place .panel { inset: 10px; border-radius: 26px; } }
@media (prefers-reduced-motion: reduce) { .js .steps li { transition: none; } }
</style>
