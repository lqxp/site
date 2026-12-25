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
.hero { display: grid; grid-template-columns: max-content minmax(0, 25em); justify-content: space-between; gap: 40px 48px; align-items: end; padding-top: clamp(20px, 2.8vw, 40px); padding-bottom: calc(var(--over) + 64px); }
h1 { font-size: var(--t-home); line-height: .96; }
figure { grid-column: 1 / -1; margin: 0; contain: inline-size; }
/* The app at 85 %: 560 px high on the page. */
.desk { display: flex; gap: 24px; zoom: .85; }
.desk :deep(.computer) { height: 659px; overflow: hidden; border-radius: 24px; }
/* A discussion opens on its last message. */
.desk :deep(.feed) { flex-direction: column-reverse; }
@media (width < 1100px) { .hero { grid-template-columns: minmax(0, 1fr); } .desk :deep(.phone) { display: none; } }
@media (width < 760px) {
  .hero { gap: 28px; }
  .desk { justify-content: center; }
  .desk :deep(.computer) { display: none; }
  .desk :deep(.phone) { display: block; }
}
@media (prefers-reduced-motion: no-preference) {
  h1, .side, .desk { animation: arrive var(--m-expressive-default-spatial-duration) var(--m-expressive-default-spatial) backwards; }
  .side { animation-delay: 60ms; }
  .desk { animation-delay: 120ms; }
  @keyframes arrive { from { translate: 0 40px; opacity: 0; } }
}
</style>
