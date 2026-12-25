<script setup lang="ts">
definePageMeta({ sheet: 'green' })
const { w, to } = useWords()
usePage(() => w.value.features.page[0]!, () => w.value.features.page[1]!)
const go = computed(() => releaseState === 'alpha' ? links.discord : to('/download'))
</script>

<template>
  <div>
    <section class="act first" data-sheet="green">
      <h1 class="huge"><Lines :of="w.features.title" /></h1>
      <p class="say">{{ w.features.text }}</p>
      <Shot name="chat" device="pc" eager />
    </section>

    <section class="act write lit" data-sheet="blue">
      <div class="words"><h2 class="huge"><Lines :of="w.features.chat.title" /></h2><p class="say">{{ w.features.chat.text }}</p><p class="more"><NuxtLink :to="to(w.features.chat.more[1]!)">{{ w.features.chat.more[0] }}</NuxtLink></p></div>
      <Shot name="list" device="phone" />
    </section>

    <section class="act files deep" data-sheet="blue">
      <Shot name="chat" device="phone" />
      <div class="words"><h2 class="big"><Lines :of="w.features.files.title" /></h2><p class="say">{{ w.features.files.text }}</p><p class="more"><NuxtLink :to="to(w.features.files.more[1]!)">{{ w.features.files.more[0] }}</NuxtLink></p></div>
    </section>

    <section class="act group" data-sheet="gold">
      <div class="words"><h2 class="big"><Lines :of="w.features.group.title" /></h2><div><p class="say">{{ w.features.group.text }}</p><p class="more"><NuxtLink :to="to(w.features.group.more[1]!)">{{ w.features.group.more[0] }}</NuxtLink></p></div></div>
      <Shot name="group" device="pc" />
    </section>

    <ActCall />
    <ActVerify />

    <section class="act pair lit" data-sheet="olive">
      <div><Shot name="stay" device="phone" /><h2 class="big"><Lines :of="w.features.time.title" /></h2><p class="say">{{ w.features.time.text }}</p><p class="more"><NuxtLink :to="to(w.features.time.more[1]!)">{{ w.features.time.more[0] }}</NuxtLink></p></div>
      <div data-sheet="gold"><Shot name="level" device="phone" /><h2 class="big"><Lines :of="w.features.level.title" /></h2><p class="say">{{ w.features.level.text }}</p><p class="more"><NuxtLink :to="to(w.features.level.more[1]!)">{{ w.features.level.more[0] }}</NuxtLink></p></div>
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
      <h2 class="huge"><Lines :of="w.features.end" /></h2>
      <p class="do"><a class="go" :href="go" rel="noopener">{{ w.hero.go[releaseState] }}</a><NuxtLink class="also" :to="to(w.features.server[1]!)">{{ w.features.server[0] }}</NuxtLink></p>
    </section>
  </div>
</template>

<style scoped>
.act { overflow: clip; }
.say { margin-top: 1.1em; }
.more { margin-top: .9em; font-size: clamp(1.1rem, 1.4vw, 1.6rem); font-weight: 620; }
.more a { display: inline-flex; align-items: center; min-height: 48px; text-decoration-thickness: 2px; text-underline-offset: .22em; }
.first { padding-top: clamp(36px, 5vw, 96px); padding-bottom: 0; }
/* The screen is larger than the page and goes on under the next act. */
.first .shot { width: calc(100% + var(--gut)); max-height: 56vw; margin-top: clamp(40px, 4.6vw, 92px); border-radius: clamp(14px, 1.7vw, 30px) 0 0; }
.write { display: grid; grid-template-columns: minmax(0, 1fr) 27vw; gap: 48px; align-items: end; padding-bottom: calc(var(--over) + clamp(64px, 8vw, 160px)); }
.write .phone { margin-bottom: calc(-1 * clamp(64px, 8vw, 160px) - 9vw); }
.files { display: grid; grid-template-columns: 27vw minmax(0, 1fr); gap: 48px 8vw; align-items: center; }
.group { padding-inline-end: 0; }
.group .words { display: grid; grid-template-columns: 7fr 5fr; gap: 24px 48px; align-items: end; padding-inline-end: var(--gut); }
.group .say { margin-top: 0; }
.group .shot { margin-top: clamp(36px, 4.4vw, 88px); border-radius: clamp(14px, 1.7vw, 30px) 0 0 clamp(14px, 1.7vw, 30px); }
.pair { display: grid; grid-template-columns: 1fr 1fr; padding: 0; }
.pair > div { padding: clamp(56px, 6vw, 120px) var(--gut) calc(var(--over) + clamp(64px, 7vw, 140px)); }
.pair > div + div { margin-left: calc(-1 * var(--over)); border-radius: var(--over) 0 0 0; }
.pair .phone { width: min(100%, 25vw); max-height: 41vw; margin-bottom: clamp(32px, 3.6vw, 72px); }
.pair h2 { font-size: clamp(min(2.7rem, 13.5vw), 5.9vw, 7.4rem); }
.both { display: grid; grid-template-columns: minmax(0, 1fr) 21vw 21vw; gap: 32px 3vw; align-items: center; }
.both .phone + .phone { margin-top: 9vw; }
.not { display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: 48px clamp(48px, 6vw, 120px); }
dl { display: grid; gap: clamp(26px, 3vw, 56px); margin: 0; }
dt { font-size: clamp(min(1.7rem, 13.6vw), 3vw, 3.8rem); font-weight: 700; line-height: 1.1; letter-spacing: -.03em; }
dd { max-width: 27em; margin: .4em 0 0; font-size: clamp(1.15rem, 1.5vw, 1.7rem); font-weight: 520; line-height: 1.4; }
.end { z-index: 3; display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 32px 48px; }
.pair, .both, .not { z-index: 3; }
@media (width < 1000px) { .not, .group .words { grid-template-columns: minmax(0, 1fr); } .both { grid-template-columns: 1fr 1fr; } .both .words { grid-column: 1 / -1; } }
@media (width < 760px) {
  .first .shot { width: 190vw; max-height: none; }
  /* The side with the poll. */
  .group { padding-inline: 0; }
  .group .words { padding-inline: var(--gut); }
  .group .shot { width: 180vw; margin-inline-start: calc(-80vw - var(--gut)); border-radius: 14px; }
  .write, .files, .pair { grid-template-columns: minmax(0, 1fr); }
  .write .phone, .files .phone, .pair .phone { width: 72vw; margin-inline: auto; }
  .write .phone { max-height: 128vw; margin-bottom: calc(-1 * clamp(64px, 8vw, 160px)); }
  .files .phone { order: 1; }
  .pair .phone { max-height: 112vw; }
  .pair > div + div { margin: calc(-1 * var(--over)) 0 0; border-radius: var(--over) var(--over) 0 0; }
  .both { gap: 32px 14px; }
}
</style>
