<script setup lang="ts">
const { w, to } = useWords()
</script>

<template>
  <section class="act hero" data-sheet="blue">
    <h1 class="huge">{{ w.hero.title[0] }}<br>{{ w.hero.title[1] }}</h1>
    <div class="side">
      <p class="say">{{ w.hero.text }}</p>
      <p class="do"><a class="go" :href="releaseState === 'alpha' ? links.discord : to('/download')" rel="noopener">{{ w.hero.go[releaseState] }}</a><span>{{ w.hero.state[releaseState] }}</span></p>
    </div>
    <figure>
      <figcaption class="sr">{{ w.hero.alt }}</figcaption>
      <div class="desk" inert><DeviceComputer /><DevicePhone /></div>
    </figure>
  </section>
</template>

<style scoped>
.hero { display: grid; grid-template-columns: max-content minmax(0, 25em); justify-content: space-between; gap: clamp(28px, 4.4vw, 88px) 48px; align-items: end; padding-top: clamp(36px, 4.4vw, 88px); padding-bottom: calc(var(--over) + clamp(56px, 6vw, 120px)); }
figure { grid-column: 1 / -1; margin: 0; contain: inline-size; }
.desk { display: flex; gap: 20px; }
.desk :deep(.computer) { height: 756px; overflow: hidden; border-radius: 30px; }
.desk :deep(.phone) { zoom: .945; }
/* A discussion opens on its last message. */
.desk :deep(.feed) { flex-direction: column-reverse; }
@media (width >= 1700px) { .desk { zoom: 1.22; } }
@media (width < 1400px) { .desk { zoom: .9; } }
@media (width < 1250px) { .desk { zoom: .78; } }
@media (width < 1100px) { .hero { grid-template-columns: minmax(0, 1fr); } .desk { zoom: .8; } .desk :deep(.phone) { display: none; } }
@media (width < 760px) {
  .hero { padding-bottom: 0; }
  .desk { zoom: 1; justify-content: center; height: 690px; overflow: hidden; margin-inline: calc(-1 * var(--gut)); }
  .desk :deep(.computer) { display: none; }
  .desk :deep(.phone) { display: block; zoom: .92; }
}
@media (prefers-reduced-motion: no-preference) {
  h1, .side, .desk { animation: arrive var(--m-expressive-default-spatial-duration) var(--m-expressive-default-spatial) backwards; }
  .side { animation-delay: 60ms; }
  .desk { animation-delay: 120ms; }
  @keyframes arrive { from { translate: 0 64px; opacity: 0; } }
}
</style>
