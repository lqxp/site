<script setup lang="ts">
import Avatar from '~/qx/ui/Avatar.vue'

const { w } = useWords()
// Eight of the real list; the app shows them in English, in every language.
const words = ['harbor', 'violin', 'copper', 'walnut', 'velvet', 'lunar', 'ribbon', 'candle']
</script>

<template>
  <section class="act verify" data-sheet="green">
    <div class="top">
      <h2 class="big">{{ w.verify.title }}</h2>
      <Avatar class="seal" name="Ana" accent="teal" size="xl" verified />
    </div>
    <ol lang="en"><li v-for="word in words" :key="word">{{ word }}</li></ol>
    <p class="say">{{ w.verify.text }}</p>
  </section>
</template>

<style scoped>
.verify { z-index: 2; padding-inline: 0; }
.top { display: flex; align-items: center; justify-content: space-between; gap: 32px; padding-inline: var(--gut); }
.top h2 { max-width: 8em; }
.seal.avatar { clip-path: var(--polygon-seal); --_size: clamp(120px, 17vw, 330px); --_type: clamp(2.6rem, 6vw, 7rem); --_bg: var(--sheet-ink); --_fg: var(--_f); letter-spacing: -.04em; }
ol { display: grid; --q: calc((100% - 2 * var(--gut)) / 4); grid-template-columns: calc(var(--q) + var(--gut)) var(--q) var(--q) calc(var(--q) + var(--gut)); margin: clamp(40px, 5.6vw, 112px) 0 clamp(32px, 3.6vw, 72px); padding: 0; list-style: none; }
li { padding: clamp(14px, 2.2vw, 44px) 0 clamp(16px, 2.5vw, 50px); background: var(--_strong); font-size: clamp(min(2rem, 10vw), 5.5vw, 7rem); font-weight: 700; line-height: 1.1; letter-spacing: -.035em; }
li:nth-child(4n + 1) { padding-inline-start: var(--gut); }
li:nth-child(n + 5) { background: var(--_soft); }
.say { padding-inline: var(--gut); max-width: 34em; }
@media (width < 760px) {
  .top { align-items: end; } .top h2 { flex: 1; }
  .top { flex-direction: column-reverse; align-items: start; }
  ol { grid-template-columns: 1fr 1fr; }
  li, li:nth-child(n + 5) { padding-inline-start: var(--gut); background: var(--_strong); }
  li:nth-child(4n + 3), li:nth-child(4n + 4) { background: var(--_soft); }
}
</style>
