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
.seal.avatar { clip-path: var(--polygon-seal); --_size: clamp(104px, 11vw, 140px); --_type: calc(var(--_size) * .32); --_bg: var(--sheet-ink); --_fg: var(--_f); letter-spacing: -.04em; }
ol { display: grid; --q: calc((100% - 2 * var(--gut)) / 4); grid-template-columns: calc(var(--q) + var(--gut)) var(--q) var(--q) calc(var(--q) + var(--gut)); margin: 40px 0 32px; padding: 0; list-style: none; }
li { padding: var(--row) 0; background: var(--_strong); font-size: var(--t-show); font-weight: 700; line-height: 1.2; letter-spacing: -.035em; }
li:nth-child(4n + 1) { padding-inline-start: var(--gut); }
li:nth-child(n + 5) { background: var(--_soft); }
.say { margin-inline: var(--gut); }
@media (width < 760px) {
  .top { align-items: end; } .top h2 { flex: 1; }
  .top { flex-direction: column-reverse; align-items: start; }
  ol { grid-template-columns: 1fr 1fr; }
  li, li:nth-child(n + 5) { padding-inline-start: var(--gut); background: var(--_strong); }
  li:nth-child(4n + 3), li:nth-child(4n + 4) { background: var(--_soft); }
}
</style>
