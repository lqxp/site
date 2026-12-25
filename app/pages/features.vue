<script setup lang="ts">
definePageMeta({ sheet: 'green' })
const { w, to } = useWords()
usePage(() => w.value.features.page[0]!, () => w.value.features.page[1]!)
const go = computed(() => releaseState === 'alpha' ? links.discord : to('/download'))
</script>

<template>
  <div>
    <section class="act first" data-sheet="green">
      <div class="words"><h1 class="huge"><Lines :of="w.features.title" /></h1><p class="say">{{ w.features.text }}</p></div>
      <Shot name="chat" device="pc" eager />
    </section>

    <section class="act write lit" data-sheet="blue">
      <div class="words"><h2 class="big"><Lines :of="w.features.chat.title" /></h2><p class="say">{{ w.features.chat.text }}</p><p class="more"><NuxtLink :to="to(w.features.chat.more[1]!)">{{ w.features.chat.more[0] }}</NuxtLink></p></div>
      <Shot name="list" device="phone" />
    </section>

    <section class="act files deep" data-sheet="blue">
      <Shot name="chat" device="phone" />
      <div class="words"><h2 class="big"><Lines :of="w.features.files.title" /></h2><p class="say">{{ w.features.files.text }}</p><p class="more"><NuxtLink :to="to(w.features.files.more[1]!)">{{ w.features.files.more[0] }}</NuxtLink></p></div>
    </section>

    <section class="act group lit" data-sheet="gold">
      <div class="words"><h2 class="big"><Lines :of="w.features.group.title" /></h2><p class="say">{{ w.features.group.text }}</p><p class="more"><NuxtLink :to="to(w.features.group.more[1]!)">{{ w.features.group.more[0] }}</NuxtLink></p></div>
      <Shot name="group" device="pc" />
    </section>

    <ActCall />
    <ActVerify />

    <section class="act pair lit" data-sheet="slate">
      <div><Shot name="stay" device="phone" /><div class="words"><h2 class="big"><Lines :of="w.features.time.title" /></h2><p class="say">{{ w.features.time.text }}</p><p class="more"><NuxtLink :to="to(w.features.time.more[1]!)">{{ w.features.time.more[0] }}</NuxtLink></p></div></div>
      <div data-sheet="gold"><Shot name="level" device="phone" /><div class="words"><h2 class="big"><Lines :of="w.features.level.title" /></h2><p class="say">{{ w.features.level.text }}</p><p class="more"><NuxtLink :to="to(w.features.level.more[1]!)">{{ w.features.level.more[0] }}</NuxtLink></p></div></div>
    </section>

    <section class="act both deep" data-sheet="blue">
      <div class="words"><h2 class="big"><Lines :of="w.features.devices.title" /></h2><p class="say">{{ w.features.devices.text }}</p><p class="more"><NuxtLink :to="to(w.features.devices.more[1]!)">{{ w.features.devices.more[0] }}</NuxtLink></p></div>
      <Shot name="devices" device="phone" /><Shot name="lock" device="phone" />
    </section>

    <section class="act not lit" data-sheet="red">
      <h2 class="big"><Lines :of="w.features.not" /></h2>
      <dl><div v-for="[what, why] in w.features.missing" :key="what"><dt>{{ what }}</dt><dd>{{ why }}</dd></div></dl>
    </section>

    <section class="act end" data-sheet="green">
      <h2 class="big"><Lines :of="w.features.end" /></h2>
      <p class="do"><a class="go" :href="go" rel="noopener">{{ w.hero.go[releaseState] }}</a><NuxtLink class="also" :to="to(w.features.server[1]!)">{{ w.features.server[0] }}</NuxtLink></p>
    </section>
  </div>
</template>

<style scoped>
.act { overflow: clip; }
.say { margin-top: .9em; }
/* A computer beside its text. It is wider than the column; on the first sheet it goes on under the next one. */
.first, .group { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, var(--shot, 72%)); gap: var(--col); }
.first { padding-block: var(--top) 0; }
.group { align-items: center; }
.first .shot { height: clamp(300px, 36vw, 470px); border-radius: clamp(12px, 1.6vw, 20px) clamp(12px, 1.6vw, 20px) 0 0; }
@media (width >= 1300px) { .first, .group { --shot: calc(var(--computer) - 64px); } .first .shot, .group .shot { margin-inline-end: -64px; } }
.write { display: grid; grid-template-columns: minmax(0, 1fr) var(--phone); gap: calc(2 * var(--col)); align-items: center; }
.files { display: grid; grid-template-columns: var(--phone) minmax(0, 1fr); gap: calc(2 * var(--col)); align-items: center; }
.pair { display: grid; grid-template-columns: 1fr 1fr; padding: 0; }
.pair > div { display: grid; grid-template-columns: var(--phone) minmax(0, 1fr); gap: 32px; align-items: center; padding: var(--pad) 32px calc(var(--over) + var(--pad)) var(--gut); }
.pair > div + div { margin-left: calc(-1 * var(--over)); padding-inline: var(--col) var(--gut); border-radius: var(--over) 0 0 0; }
.both { display: grid; grid-template-columns: minmax(0, 1fr) var(--phone) var(--phone); gap: 32px; align-items: center; }
.both .phone + .phone { margin-top: 56px; }
.not { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 32px var(--col); }
dl { display: grid; gap: 24px; margin: 0; }
dt { font-size: var(--t-small); font-weight: 700; line-height: 1.15; letter-spacing: -.02em; }
dd { max-width: 34em; margin: .25em 0 0; font-weight: 500; line-height: 1.45; }
.end { z-index: 3; display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 24px 48px; }
.pair, .both, .not { z-index: 3; }
@media (width < 1160px) { .pair > div { grid-template-columns: minmax(0, 1fr); align-content: start; } }
@media (width < 1000px) {
  .first, .group, .not { grid-template-columns: minmax(0, 1fr); }
  .both { grid-template-columns: repeat(2, minmax(0, var(--phone))); }
  .both .words { grid-column: 1 / -1; }
}
@media (width < 760px) {
  .first .shot, .group .shot { width: 180vw; height: auto; border-radius: 14px; }
  .first .shot { max-height: 72vw; border-radius: 14px 14px 0 0; }
  /* The side with the poll. */
  .group { padding-inline: 0; }
  .group .words { padding-inline: var(--gut); }
  .group .shot { margin-inline-start: calc(-80vw - var(--gut)); }
  .write, .files, .pair { grid-template-columns: minmax(0, 1fr); gap: var(--gap, 32px); }
  .pair { --gap: 0px; }
  .phone { justify-self: center; }
  .files .phone { order: 1; }
  .pair > div + div { margin: calc(-1 * var(--over)) 0 0; border-radius: var(--over) var(--over) 0 0; }
  .pair > div, .pair > div + div { padding-inline: var(--gut); }
  .both { gap: 28px 14px; }
}
</style>
