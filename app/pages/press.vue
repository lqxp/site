<script setup lang="ts">
definePageMeta({ sheet: 'blue' })
const { w } = useWords()
usePage(() => w.value.press.page[0]!, () => w.value.press.page[1]!)
const logos = [['white', '#1c71d8', '#fff'], ['blue', '#fff', '#000'], ['black', '#b7d7ff', '#000'], ['icon', '#edd0a0', '#000']] as const
const colours = [['#1c71d8', '#fff'], ['#1d4f90', '#fff'], ['#b7d7ff', '#000'], ['#000000', '#fff'], ['#ffffff', '#000']] as const
const file = (name: string) => (name === 'icon' ? '/brand/qxchat-icon' : `/brand/qxchat-logo-${name}`)
</script>

<template>
  <div>
    <section class="act first" data-sheet="blue">
      <h1 class="huge"><Lines :of="w.press.title" /></h1>
      <div><p class="say">{{ w.press.text }}</p><p class="do"><a class="go" href="/brand/qxchat-logos.zip" download>{{ w.press.go }}</a></p></div>
    </section>
    <section class="logos">
      <figure v-for="[name, ground, ink] in logos" :key="name" :class="name" :style="{ background: ground, color: ink }">
        <img :src="`${file(name)}.svg`" :alt="`QxChat, ${w.press.logos[name]}`" :width="name === 'icon' ? 180 : 515" height="180" loading="lazy">
        <figcaption><span>{{ w.press.logos[name] }}</span><a :href="`${file(name)}.svg`" download :aria-label="`SVG, ${w.press.logos[name]}`">SVG</a><a :href="`${file(name)}${name === 'icon' ? '-1024' : ''}.png`" download :aria-label="`PNG, ${w.press.logos[name]}`">PNG</a></figcaption>
      </figure>
    </section>
    <section class="act colours deep">
      <div class="top"><h2 class="big"><Lines :of="w.press.colours" /></h2><p class="say">{{ w.press.rules }}</p></div>
      <ul><li v-for="([hex, ink], i) in colours" :key="hex" :style="{ background: hex, color: ink }"><strong>{{ w.press.names[i] }}</strong><code>{{ hex }}</code></li></ul>
    </section>
    <section class="act fonts lit" data-sheet="gold">
      <h2 class="say">{{ w.press.fonts }}</h2>
      <div><p><span aria-hidden="true">Aa</span>SN Pro</p><p class="mono"><span aria-hidden="true">{}</span>JetBrains Mono</p></div>
    </section>
    <section class="act who deep" data-sheet="ink">
      <h2 class="say"><Lines :of="w.press.who" /></h2>
      <dl><div v-for="[name, role] in w.press.people" :key="name"><dt class="big">{{ name }}</dt><dd class="say">{{ role }}</dd></div></dl>
      <p class="say"><a :href="links.mail">{{ w.press.ask }}</a></p>
    </section>
  </div>
</template>

<style scoped>
.first { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 26em); gap: 32px 48px; align-items: end; padding-top: clamp(36px, 5vw, 96px); }
.first .say { font-size: clamp(1.15rem, 1.45vw, 1.7rem); }
.logos { position: relative; display: grid; grid-template-columns: 7fr 5fr; margin-top: calc(-1 * var(--over)); }
figure { position: relative; display: grid; place-items: center; min-height: clamp(300px, 34vw, 640px); margin: 0 0 calc(-1 * var(--over)); padding: 72px var(--gut) calc(var(--over) + 72px); }
.white { grid-column: 1 / -1; min-height: clamp(320px, 46vw, 900px); border-radius: var(--over) var(--over) 0 0; }
.blue { grid-row: span 2; border-radius: var(--over) 0 0 0; }
.logos .black { border-radius: 0 var(--over) 0 0; }
.blue, .icon { margin-bottom: 0; }
.icon { min-height: clamp(280px, 26vw, 520px); margin-top: 0; border-radius: var(--over) 0 0 0; }
figure img { width: min(100%, 34vw); height: auto; }
.white img { width: min(100%, 72vw); }
.icon img { width: clamp(120px, 12vw, 240px); }
figcaption { position: absolute; right: var(--gut); bottom: calc(var(--over) + 16px); left: var(--gut); display: flex; align-items: center; gap: 4px; font-size: 1.0625rem; font-weight: 620; }
figcaption span { margin-inline-end: auto; }
figcaption a { display: inline-flex; align-items: center; min-height: 48px; padding-inline: 18px; border-radius: 24px; text-decoration: none; }
figcaption a:hover { background: color-mix(in srgb, currentColor 16%, transparent); }
figcaption a:active { background: color-mix(in srgb, currentColor 26%, transparent); }
.colours { padding-inline: 0; padding-bottom: var(--over); background: var(--c-surface); }
.top { display: grid; grid-template-columns: 7fr 5fr; gap: 28px 48px; align-items: end; padding-inline: var(--gut); }
.top .say { font-size: clamp(1.15rem, 1.45vw, 1.7rem); }
/* As much of each as the logo and the site use. */
ul { display: flex; margin: clamp(40px, 5vw, 96px) 0 0; padding: 0; list-style: none; }
li { display: flex; flex: 2; flex-direction: column; justify-content: flex-end; min-width: 0; height: clamp(280px, 32vw, 620px); margin-left: calc(-1 * var(--over)); padding: 24px 20px calc(var(--over) + 24px) calc(var(--over) * .4 + 20px); border-radius: var(--over) 0 0 0; }
li:first-child { flex: 5; margin: 0; padding-left: var(--gut); border-radius: 0; }
li:nth-child(2) { flex: 3; }
li strong { font-size: clamp(1.1rem, 1.6vw, 1.9rem); font-weight: 700; line-height: 1.15; }
code { font-family: var(--mono); font-size: clamp(1rem, 1.2vw, 1.4rem); }
.fonts div { display: grid; grid-template-columns: 1fr 1fr; gap: 24px 48px; margin-top: 24px; }
.fonts p { font-size: clamp(1.3rem, 2vw, 2.4rem); font-weight: 650; }
.fonts span { display: block; font-size: clamp(9rem, 26vw, 34rem); font-weight: 720; line-height: 1; letter-spacing: -.05em; }
.mono { font-family: var(--mono); }
.who { color: var(--sheet-on-ink); }
.who a { display: inline-flex; align-items: center; min-height: 48px; text-underline-offset: .22em; }
dl { display: grid; gap: clamp(20px, 2.4vw, 48px); margin: clamp(28px, 3vw, 56px) 0 clamp(48px, 5vw, 96px); }
dl div { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 32px; }
dd { margin: 0; }
@media (width < 1000px) { .first, .top { grid-template-columns: 1fr; } }
@media (width < 760px) {
  .logos { display: block; }
  figure, .logos .black, .icon { min-height: 270px; border-radius: var(--over) var(--over) 0 0; }
  figure img { width: 74%; }
  .blue { margin-bottom: calc(-1 * var(--over)); }
  .fonts span { font-size: 32vw; }
  .fonts div { gap: 16px; }
  ul { display: block; }
  li, li:first-child { flex-direction: row; align-items: center; justify-content: space-between; height: 128px; margin: 0 0 calc(-1 * var(--over)); padding: 0 var(--gut) var(--over); border-radius: var(--over) var(--over) 0 0; }
  li:first-child { height: 220px; }
  li:last-child { margin: 0; }
}
</style>
