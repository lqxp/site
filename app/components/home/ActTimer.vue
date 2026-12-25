<script setup lang="ts">
const { w } = useWords()
</script>

<template>
  <section class="act timer lit" data-sheet="red">
    <div><h2 class="big">{{ w.timer.title[0] }}<br>{{ w.timer.title[1] }}</h2><p class="say">{{ w.timer.text }}</p></div>
    <ul><li v-for="(time, i) in w.timer.times" :key="time" :style="{ '--i': i }">{{ time }}</li></ul>
  </section>
</template>

<style scoped>
.timer { z-index: 3; display: grid; grid-template-columns: 1fr auto; gap: 48px; align-items: end; }
.say { max-width: 19em; margin-top: 28px; }
ul { margin: 0; padding: 0; list-style: none; text-align: end; }
li { font-size: calc(1.6vw * pow(1.31, var(--i))); font-weight: 720; line-height: 1.12; letter-spacing: -.035em; white-space: nowrap; }
@media (width < 760px) { .timer { grid-template-columns: 1fr; } ul { text-align: start; } li { font-size: calc(5vw * pow(1.225, var(--i))); } }
</style>
