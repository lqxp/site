<script setup lang="ts">
definePageMeta({ sheet: 'blue' })
const { lang, w, to } = useWords()
usePage(() => w.value.press.page[0]!, () => w.value.press.page[1]!)
/** Each colour with the logo that goes on it, as much of each as the site uses. */
const colours = [['blue', '#1c71d8', '#fff', 'white'], ['deep', '#1d4f90', '#fff', 'white'], ['light', '#b7d7ff', '#000', 'black'], ['black', '#000000', '#fff', 'white'], ['white', '#ffffff', '#000', 'blue']] as const
const scenes = [{ name: 'chat', sheet: 'blue', pc: 'dark', phone: 'light' }, { name: 'group', sheet: 'gold', pc: 'light', phone: 'dark' }] as const
const pocket = ['list', 'settings', 'lock'] as const
const rows = Object.entries(pressShots) as [PressShot, readonly Device[]][]
</script>

<template>
  <div>
    <section class="act first" data-sheet="blue">
      <h1 class="huge"><Lines :of="w.press.title" /></h1>
      <div><p class="say">{{ w.press.text }}</p><p class="do"><a class="go" href="/press/qxchat-press.zip" download>{{ w.press.go }}</a></p></div>
    </section>

    <section class="act texts lit" data-sheet="gold">
      <article v-for="([title, text], i) in w.press.texts" :key="title" :class="`t${i}`" data-copied>
        <header><h2>{{ title }}</h2><button type="button" data-copy aria-live="polite" :aria-describedby="`text-${i}`">{{ w.press.copy }}</button></header>
        <blockquote :id="`text-${i}`">{{ text }}</blockquote>
      </article>
    </section>

    <section v-for="{ name, sheet, pc, phone } in scenes" :key="name" class="act scene" :class="[name, name === 'chat' ? 'deep' : 'lit']" :data-sheet="sheet">
      <div class="words"><h2 class="big">{{ w.press.shots[name][0] }}</h2><p class="say">{{ w.press.shots[name][1] }}</p></div>
      <div class="screens"><Shot :name="name" device="pc" :only="pc" /><Shot :name="name" device="phone" :only="phone" /></div>
    </section>
    <section class="act pocket" data-sheet="green">
      <div class="words"><h2 class="big">{{ w.press.shots.phone[0] }}</h2><p class="say">{{ w.press.shots.phone[1] }}</p></div>
      <div class="screens" tabindex="0" role="group" :aria-label="w.press.shots.phone[0]"><Shot v-for="(name, i) in pocket" :key="name" :name="name" device="phone" :only="i % 2 ? 'light' : 'dark'" /></div>
      <!-- Every picture in full size. -->
      <ul>
        <template v-for="[name, devices] in rows" :key="name">
          <li v-for="device in devices" :key="device"><p><strong>{{ w.press.names[name] }}</strong> <span>{{ w.press.device[device] }}</span></p><a v-for="theme in themes" :key="theme" :href="pressFile(name, device, theme, lang)" download :aria-label="`PNG, ${w.press.names[name]}, ${w.press.device[device]}, ${w.press.theme[theme]}`">{{ w.press.theme[theme] }}</a></li>
        </template>
      </ul>
      <p class="note">{{ w.press.shotsNote }}</p>
    </section>

    <section class="act logo deep">
      <div class="top"><h2 class="big"><Lines :of="w.press.logo" /></h2><p class="say">{{ w.press.rules }}</p></div>
      <ul>
        <li v-for="([id, hex, ink, file], i) in colours" :key="id" :class="id" :style="{ background: hex, color: ink }">
          <img :src="`/brand/qxchat-logo-${file}.svg`" :alt="i ? '' : 'QxChat'" width="515" height="180" loading="lazy">
          <p><strong>{{ w.press.colours[i] }}</strong><code>{{ hex }}</code><a :href="`/brand/qxchat-logo-${file}.svg`" download :aria-label="`SVG, ${w.press.colours[i]}`">SVG</a><a :href="`/brand/qxchat-logo-${file}.png`" download :aria-label="`PNG, ${w.press.colours[i]}`">PNG</a></p>
        </li>
      </ul>
    </section>
    <section class="act marks" data-sheet="blue">
      <div class="icon"><img src="/brand/qxchat-icon.svg" :alt="w.press.icon" width="300" height="300" loading="lazy"><p><strong>{{ w.press.icon }}</strong><a href="/brand/qxchat-icon.svg" download :aria-label="`SVG, ${w.press.icon}`">SVG</a><a href="/brand/qxchat-icon-1024.png" download :aria-label="`PNG, ${w.press.icon}`">PNG</a></p></div>
      <div class="fonts"><p>SN Pro<small>{{ w.press.fonts[0] }}</small></p><p class="mono">JetBrains Mono<small>{{ w.press.fonts[1] }}</small></p><p class="say">{{ w.press.fontsNote }}</p></div>
    </section>

    <section class="act facts lit" data-sheet="green">
      <h2 class="big"><Lines :of="w.press.factsTitle" /></h2>
      <ul><li v-for="[fact, page] in w.press.facts" :key="fact"><NuxtLink :to="to(page)">{{ fact }}</NuxtLink></li></ul>
    </section>
    <section class="act who deep" data-sheet="ink">
      <p class="big"><span v-for="line in w.press.who" :key="line">{{ line }}</span></p>
      <dl><div v-for="[name, role] in w.press.people" :key="name"><dt>{{ name }}</dt><dd>{{ role }}</dd></div></dl>
    </section>
    <section class="act ask lit" data-sheet="blue">
      <h2 class="big"><Lines :of="w.press.ask" /></h2>
      <div><p class="say">{{ w.press.askText }}</p><p class="mail"><a :href="links.mail">contact@qxch.at</a></p></div>
    </section>
  </div>
</template>

<style scoped>
ul { margin: 0; padding: 0; list-style: none; }
.first, .ask { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 32px 48px; align-items: end; }
.first { padding-top: clamp(36px, 5vw, 96px); }

/* Three lengths of the same text, each a step of the same surface. */
.texts { padding: 0 0 var(--over); overflow: clip; }
article { position: relative; padding: clamp(28px, 3.4vw, 68px) var(--gut) calc(var(--over) + clamp(36px, 4vw, 80px)); }
article + article { margin-top: calc(-1 * var(--over)); border-radius: var(--over) 0 0 0; }
.t1 { margin-left: 12vw; background: var(--_soft); }
.t2 { margin-left: 24vw; margin-bottom: calc(-1 * var(--over)); background: var(--_strong); }
/* The second step goes on down beside the third. */
.t1::after { position: absolute; top: calc(100% - 1px); left: 0; width: calc(12vw + var(--over)); height: 400vh; background: inherit; content: ''; }
article header { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
article h2 { font-size: clamp(1.15rem, 1.45vw, 1.7rem); font-weight: 680; }
article button { flex: none; min-width: 108px; min-height: 48px; padding: 0 22px; border: 0; border-radius: 24px; background: color-mix(in srgb, var(--_ink) 12%, transparent); font-size: 1.0625rem; font-weight: 680; cursor: pointer; }
article button:hover { background: color-mix(in srgb, var(--_ink) 20%, transparent); }
article button:active { background: color-mix(in srgb, var(--_ink) 28%, transparent); }
:root:not(.js) article button { display: none; }
blockquote { margin: .5em 0 0; text-wrap: pretty; }
.t0 blockquote { font-size: clamp(min(2.1rem, 10.5vw), 4.7vw, 6rem); font-weight: 700; line-height: 1.08; letter-spacing: -.035em; }
.t1 blockquote { font-size: clamp(1.4rem, 2.35vw, 3rem); font-weight: 580; line-height: 1.28; letter-spacing: -.012em; }
.t2 blockquote { max-width: 44em; font-size: clamp(1.125rem, 1.4vw, 1.65rem); font-weight: 500; line-height: 1.5; }

/* The computer leaves the page on one side, the phone stands beside it. */
.scene { padding-bottom: calc(var(--over) + clamp(48px, 5vw, 96px)); overflow: clip; }
.words { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 12px 48px; }
.scene .screens { display: grid; grid-template-columns: 20.7vw minmax(0, 1fr); gap: 3.4vw; align-items: center; margin-top: clamp(36px, 4.4vw, 88px); margin-inline-end: calc(-1 * var(--gut)); }
.scene .phone { order: -1; }
.scene .pc { border-radius: clamp(14px, 1.7vw, 30px) 0 0 clamp(14px, 1.7vw, 30px); }
.group .screens { grid-template-columns: minmax(0, 1fr) 20.7vw; margin-inline: calc(-1 * var(--gut)) 0; }
.group .phone { order: 1; }
.group .pc { border-radius: 0 clamp(14px, 1.7vw, 30px) clamp(14px, 1.7vw, 30px) 0; }
.pocket .screens { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0 4.4vw; align-items: start; margin-top: clamp(36px, 4.4vw, 88px); }
.pocket .screens > :nth-child(2) { margin-top: 5vw; }
.pocket .screens > :nth-child(3) { margin-top: 10vw; }
.pocket ul { display: grid; grid-template-columns: 1fr 1fr; gap: 0 48px; margin-top: clamp(48px, 5vw, 96px); }
.pocket li { display: flex; flex-wrap: wrap; align-items: center; min-height: 64px; font-size: clamp(1.125rem, 1.35vw, 1.6rem); }
.pocket strong { font-weight: 680; }
.pocket li p { margin-inline-end: auto; }
.pocket li span { margin-inline-start: .3em; color: var(--_quiet); }
.pocket li a, .logo a, .icon a { display: inline-flex; align-items: center; min-height: 48px; padding-inline: 16px; border-radius: 24px; font-weight: 620; text-underline-offset: .22em; text-decoration-thickness: 2px; }
.pocket li a:hover, .logo a:hover, .icon a:hover { background: color-mix(in srgb, currentColor 14%, transparent); }
.pocket li a:active, .logo a:active, .icon a:active { background: color-mix(in srgb, currentColor 24%, transparent); }
.note { max-width: 46em; margin-top: 2em; font-size: 1.125rem; }

.logo { padding-inline: 0; padding-bottom: 0; background: var(--c-surface); }
.top { display: grid; grid-template-columns: 7fr 5fr; gap: 28px 48px; align-items: end; padding-inline: var(--gut); }
.logo ul { display: grid; grid-template-columns: 7fr 5fr; margin-top: clamp(40px, 5vw, 96px); }
.logo li { position: relative; display: grid; place-items: center; min-height: clamp(300px, 27vw, 540px); padding: 48px var(--gut) 104px; }
.logo li img { width: min(100%, 25vw); height: auto; }
.logo .blue { grid-column: 1 / -1; min-height: clamp(340px, 46vw, 900px); padding-bottom: calc(104px + var(--over)); border-radius: var(--over) var(--over) 0 0; }
.logo .blue img { width: min(100%, 68vw); }
.logo .deep, .logo .light { margin-top: calc(-1 * var(--over)); padding-bottom: calc(104px + var(--over)); border-radius: var(--over) 0 0 0; }
.logo .light { border-radius: 0 var(--over) 0 0; }
.logo .black, .logo .white { margin-top: calc(-1 * var(--over)); padding-bottom: calc(104px + var(--over)); border-radius: var(--over) 0 0 0; }
.logo .white { border-radius: 0 var(--over) 0 0; }
.logo li p { position: absolute; right: calc(var(--gut) - 16px); bottom: calc(var(--over) + 20px); left: var(--gut); display: flex; flex-wrap: wrap; align-items: center; font-size: 1.0625rem; }
.logo li strong { margin-inline-end: 14px; font-weight: 680; }
code { margin-inline-end: auto; font-family: var(--mono); }
.marks { display: grid; grid-template-columns: 5fr 7fr; gap: 48px; align-items: center; }
.icon img { width: clamp(170px, 23vw, 440px); height: auto; }
.icon p { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; margin-top: 20px; font-size: 1.0625rem; }
.icon strong { margin-inline-end: 12px; }
.fonts > p:not(.say) { font-size: clamp(min(3rem, 15vw), 7.4vw, 9.4rem); font-weight: 720; line-height: 1; letter-spacing: -.045em; }
.fonts > p + p { margin-top: .5em; }
.fonts .mono { font-family: var(--mono); font-size: clamp(min(2.1rem, 10.5vw), 5vw, 6.4rem) !important; letter-spacing: -.06em; }
small { display: block; margin-top: .5em; font: 560 clamp(1.1rem, 1.4vw, 1.6rem)/1.3 var(--font); letter-spacing: 0; }

.facts ul { margin: clamp(36px, 4.4vw, 88px) calc(-1 * var(--gut)) 0; }
.facts li a { display: block; padding: clamp(12px, 1.25vw, 24px) var(--gut); font-size: clamp(1.45rem, 2.75vw, 3.5rem); font-weight: 640; line-height: 1.18; letter-spacing: -.022em; text-wrap: balance; text-decoration-color: color-mix(in srgb, currentColor 28%, transparent); text-decoration-thickness: 2px; text-underline-offset: .2em; }
.facts li a:hover { background: var(--_soft); text-decoration-color: currentColor; }
.facts li a:active { background: var(--_strong); }
.facts li a:focus-visible { outline-offset: -6px; }
.who { color: var(--sheet-on-ink); }
.who .big { font-size: clamp(min(2.3rem, 11.5vw), 5vw, 6.6rem); line-height: 1.06; }
.who .big span { display: block; }
.who .big span + span { margin-top: .4em; }
dl { display: flex; flex-wrap: wrap; gap: 28px clamp(48px, 8vw, 160px); margin: clamp(48px, 5vw, 96px) 0 0; }
dt { font-size: clamp(min(2rem, 10vw), 3.2vw, 4rem); font-weight: 720; line-height: 1.1; letter-spacing: -.03em; }
dd { margin: .3em 0 0; font-size: clamp(1.1rem, 1.4vw, 1.6rem); }
.mail { margin-top: 1em; font-size: clamp(min(1.5rem, 7.5vw), 2.9vw, 3.6rem); font-weight: 700; letter-spacing: -.03em; }
.mail a { display: inline-block; padding-block: 8px; text-underline-offset: .18em; text-decoration-thickness: 3px; }

@media (width < 1000px) { .first, .ask, .top, .marks, .pocket ul { grid-template-columns: minmax(0, 1fr); } }
@media (width < 760px) {
  .t1 { margin-left: 20px; } .t2 { margin-left: 40px; }
  article { padding-inline: 20px; }
  .t0 { padding-inline: var(--gut); }
  .scene .screens { display: block; margin-inline: 0; }
  .scene .pc { width: 170vw; border-radius: 14px; }
  .group .pc { margin-inline-start: -78vw; }
  .scene .phone { width: 68vw; margin: 24px 0 0 auto; }
  .group .phone { margin-inline: 0 auto; }
  .pocket .screens { display: flex; gap: 14px; overflow-x: auto; margin-inline: calc(-1 * var(--gut)); padding-inline: var(--gut); scroll-snap-type: x mandatory; scroll-padding: var(--gut); }
  .pocket .screens > * { flex: 0 0 64vw; margin-top: 0 !important; scroll-snap-align: start; }
  .pocket li { padding-block: 8px; line-height: 1.3; }
  .pocket li span { display: block; margin: 0; }
  .logo ul { display: block; }
  .logo li, .logo li.white, .logo li.light { min-height: 250px; border-radius: var(--over) var(--over) 0 0; }
  .logo li img, .logo .blue img { width: 72%; }
}
</style>
