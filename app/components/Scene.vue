<script setup lang="ts">
/** A drawing that follows the reader's scroll, one text for each moment. Without script, the texts and what they show. */
const props = defineProps<{ name: SceneName }>()
const { lang } = useWords()
const scene = computed(() => readScene(props.name, lang.value))
useHead({ script: [{ src: `/scenes/${props.name}.js`, type: 'module', defer: true }], link: [{ rel: 'modulepreload', href: '/scenes/engine.js' }] })
</script>

<template>
  <section class="scene" :class="`scene-${name}`" :data-words="JSON.stringify(scene.data)" :aria-label="scene.moments[0]!.texts[0]!.text">
    <div class="ruler" />
    <div class="story" :style="{ '--last': scene.moments.length - 1 }">
      <template v-for="(m, n) in scene.moments" :key="n">
        <div v-if="!n || m.colour !== scene.moments[n - 1]!.colour" class="place" :data-tint="m.colour" :style="{ '--n': n }" aria-hidden="true"><div v-if="!m.bare" class="panel" /></div>
        <div class="moment" :data-tint="m.colour" :data-tone="m.tone" :style="{ '--n': n }">
          <h2 :data-text="m.texts[0]!.template">{{ m.texts[0]!.text }}</h2>
          <div class="view"><div class="art" aria-hidden="true"><div v-if="!m.bare" class="panel" /><canvas /></div></div>
          <p :data-text="m.texts[1]!.template">{{ m.texts[1]!.text }}</p>
          <p class="alt" :data-text="m.texts[2]!.template">{{ m.texts[2]!.text }}</p>
          <a v-if="!n" class="skip-text" href="#text">{{ scene.skip }}</a>
        </div>
      </template>
      <div class="stage"><div class="view"><div class="art" aria-hidden="true"><canvas /></div></div></div>
    </div>
  </section>
</template>

<style>
/* Colours: the app's sheets (tokens.css) and two of its chats (chatColour.ts). */
.scene, .nav[data-tint] {
  --s-ink: var(--sheet-ink); --s-on-ink: var(--sheet-on-ink); --s-on-surface: #e1e5ef; --s-surface: #0c0e12; --s-still: #1c2026; --s-quiet: #a5abb8;
  --s-copper: #733510; --s-copper-ink: #fcc7ad; --s-teal: #00504b; --s-teal-ink: #a1e3dc;
  --s-olive: #405a10; --s-blue: #1d4f90; --s-green: #005e52; --s-gold: #8a5d00; --s-slate: #37474f; --s-red: #7a2b2b; --s-seal: #b3413b; --s-gold-ink: #edd0a0;
}
.scene { --step: 145svh; --edge: 14px; --left: 42%; position: relative; isolation: isolate; }
:root[data-theme="light"] :is(.scene, .nav[data-tint]) {
  --s-on-surface: #2e333a; --s-surface: #f9f9fe; --s-still: #e5e8f0; --s-quiet: #5b616c;
  --s-copper: #fcc7ad; --s-copper-ink: #733510; --s-teal: #a1e3dc; --s-teal-ink: #00504b;
  --s-olive: #c7ddac; --s-blue: #b7d7ff; --s-green: #a1e4d6; --s-gold: #edd0a0; --s-slate: #c5d8e1; --s-red: #ffc3be; --s-seal: #ff9d94; --s-gold-ink: #6c4800;
}
[data-tint] { --_f: var(--s-copper); --_s: color-mix(in srgb, var(--sheet-shade) var(--sheet-strong), var(--_f)); --_strong: var(--_s); --_soft: color-mix(in srgb, var(--_s) 45%, var(--_f)); background: var(--_f); color: var(--sheet-ink); }
[data-tint="teal"] { --_f: var(--s-teal); } [data-tint="olive"] { --_f: var(--s-olive); } [data-tint="blue"] { --_f: var(--s-blue); } [data-tint="green"] { --_f: var(--s-green); } [data-tint="gold"] { --_f: var(--s-gold); } [data-tint="slate"] { --_f: var(--s-slate); } [data-tint="red"] { --_f: var(--s-red); }
[data-tone="soft"] { background: var(--_soft); }
[data-tone="strong"] { background: var(--_s); }

.moment h2 { font-size: clamp(min(2.6rem, 13vw), 5.6vw, 7.5rem); font-weight: 720; line-height: .95; letter-spacing: -.04em; text-wrap: balance; }
.moment p { max-width: 25em; font-size: clamp(1.125rem, 1.55vw, 1.9rem); font-weight: 520; line-height: 1.4; text-wrap: pretty; overflow-wrap: anywhere; }
.moment .alt { color: color-mix(in srgb, var(--sheet-ink) 90%, var(--_f)); font-size: 1.125rem; }
.skip-text { display: inline-flex; align-items: center; align-self: start; min-height: 48px; font-size: 1.125rem; font-weight: 650; text-underline-offset: .22em; }

/* Read as a document: without script, or when less motion is asked. */
.place, .stage, .scene .view { display: none; }
.ruler { position: absolute; visibility: hidden; width: var(--over); height: var(--step); }
.moment { position: relative; display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 20px var(--gut); align-content: start; margin-top: calc(-1 * var(--over)); padding: clamp(40px, 6vw, 110px) var(--gut) calc(clamp(40px, 6vw, 110px) + var(--over)); border-radius: var(--over) var(--over) 0 0; box-shadow: 0 -1px 0 color-mix(in srgb, var(--sheet-ink) 14%, transparent); }
.place + .moment { box-shadow: none; }
.place:first-child + .moment { margin-top: 0; border-radius: 0; }
.moment > :is(h2, p, a) { grid-column: 1; }
.js .moment .alt { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.js .moment .view { position: relative; display: block; grid-area: 1 / 2 / span 9; width: 100%; max-width: 560px; aspect-ratio: 39 / 50; margin-inline: auto; overflow: clip; }
.moment .art > .panel { position: absolute; inset: 10px; border-radius: 26px; background: var(--s-surface); }
.art, .scene canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
@media (width < 760px) { .moment h2 { font-size: clamp(min(1.9rem, 15.2vw), 10.2vw, 2.9rem); } .moment { display: flex; flex-direction: column; } .js .moment .view { order: 5; } }

/* The pile that moves. Everything lies in one cell; each sheet waits lower, and stays once it has landed. */
@media screen and (prefers-reduced-motion: no-preference) {
  .js {
    & .story { display: grid; grid-template-columns: 100%; height: calc((var(--last) + .62) * var(--step) + 100svh); }
    & .story > * { grid-area: 1 / 1; position: sticky; top: 0; height: 100svh; margin-top: calc(var(--n, 0) * var(--step)); border-radius: var(--over) var(--over) 0 0; }
    & .story > :is(.place:first-child, .place:first-child + .moment) { border-radius: 0; }
    & .moment { display: flex; flex-direction: column; gap: 16px; width: var(--left); padding: clamp(48px, 13svh, 170px) clamp(24px, 3vw, 72px) clamp(48px, 13svh, 170px) var(--gut); box-shadow: none; }
    & .moment p:not(.alt) { margin-top: auto; }
    & .moment .view { display: none; }
    & .place { display: block; overflow: hidden; }
    & .place .panel { position: absolute; inset: var(--edge) var(--edge) var(--edge) var(--left); border-radius: 36px; background: var(--s-surface); }
    & .stage { display: block; z-index: 2; pointer-events: none; }
    & .stage .view { position: absolute; display: block; inset: 0 0 0 var(--left); overflow: hidden; }
  }
  @media (width < 760px) {
    .scene { --step: 112svh; --edge: 10px; --left: 0px; }
    .js {
      /* The drawing's sheets rise behind the text, which stays until the next one covers it. */
      & .place { height: calc(60svh + var(--over)); }
      & .place .panel { inset: var(--edge) var(--edge) calc(var(--over) + 4px) var(--edge); border-radius: 26px; }
      & .moment { z-index: 1; top: 60svh; width: 100%; height: 40svh; margin-top: calc(var(--n) * var(--step) + 60svh); gap: 12px; padding: 26px 22px 12px; }
      & .moment p:not(.alt) { margin-top: 0; }
      & .moment p { font-size: clamp(1rem, 4.45vw, 1.2rem); line-height: 1.36; }
      & .stage .view { inset: 0 0 40svh 0; }
    }
  }
  /* A phone held flat: too low for the pile's large type. */
  @media (height < 560px) and (width >= 760px) { .js { & .moment { padding-block: 28px; } & .moment h2 { font-size: 2.2rem; } & .moment p { font-size: 1rem; } } }
}

/* Labels over the drawing. */
.label { position: absolute; top: 0; left: 0; overflow: hidden; visibility: hidden; color: var(--s-on-surface); font-size: clamp(.95rem, 1.3vw, 1.6rem); font-weight: 560; line-height: 1.3; white-space: nowrap; }
.label > span { display: block; }
.label b { font-weight: 720; }
.label.on-sheet { color: var(--sheet-ink); }
.moment .label { font-size: 1rem; }
/* The names of people. */
.label.name.dark { color: var(--sheet-on-ink); background: var(--sheet-ink); }
.label.name { font-size: clamp(1.25rem, 1.75vw, 2.1rem); font-weight: 660; }
/* What a part of a column is: its size, then its name. */
.label.part { font-size: clamp(1rem, 1.5vw, 1.8rem); line-height: 1.15; }
.label.patch { padding: .5em .7em; border-radius: .8em; background: var(--s-surface); }
.label.part b { display: block; font-size: 1.7em; line-height: 1; letter-spacing: -.03em; }
@media (width < 760px) { .label.large { font-size: 1.3rem; } }

.plate { color: var(--sheet-ink); }
.plate > span { position: absolute; inset: clamp(8px, .9vw, 18px) auto auto clamp(10px, 1.3vw, 24px); }
.plate b { display: block; margin-bottom: 2px; font-size: clamp(min(1.75rem, 14vw), 3.9vw, 5rem); line-height: 1; letter-spacing: -.045em; font-variant-numeric: tabular-nums; }
.moment .plate b { font-size: 1.75rem; }
.plate.flat > span { top: 0; } .plate.flat b { display: inline; font-size: 1em; letter-spacing: 0; }
.shelf { right: 0; }
.hours { position: absolute; top: 0; overflow: hidden; color: var(--sheet-ink); font-size: clamp(.8rem, 1.05vw, 1.25rem); font-weight: 600; font-variant-numeric: tabular-nums; white-space: pre; }
.moment .hours { font-size: .8rem; }

/* The sentence: the bubble's own text, which the reader can change. */
.sentence { position: absolute; top: 0; left: 0; z-index: 1; overflow: hidden auto; scrollbar-width: none; border-radius: 12px; color: var(--sheet-ink); font-weight: 470; white-space: pre-wrap; overflow-wrap: anywhere; outline-offset: 6px; pointer-events: auto; cursor: text; }
.sentence:focus-visible { outline: 3px solid color-mix(in srgb, var(--sheet-ink) 45%, transparent); }
.sentence:empty::before { content: attr(data-default); opacity: .6; }
.label.change { color: var(--s-quiet); background: var(--s-surface); }
</style>
