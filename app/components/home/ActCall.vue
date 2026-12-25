<script setup lang="ts">
import CallTile from '~/qx/features/calls/CallTile.vue'
import type { Accent } from '~/qx/features/chat/types'
import IconButton from '~/qx/ui/m3/IconButton.vue'
import { mic, videocam, callEnd, screenShare } from '~/qx/ui/icons/symbols'
import { chatTint } from '~/qx/ui/chatTint'

const { w } = useWords()
const people: [string, Accent, boolean?][] = [['Sofia', 'rose'], ['Ana', 'teal'], ['Léo', 'copper', true], ['Ivan', 'blue'], ['Noah', 'green']]
const person = (name: string, accent: Accent, muted = false) => ({ id: name, name, accent, stream: null, muted, speaking: name === 'Sofia', trust: 'verified' as const, poor: false })
</script>

<template>
  <section class="act call deep">
    <div class="words"><h2 class="big">{{ w.call.title[0] }}<br>{{ w.call.title[1] }}</h2><p class="say">{{ w.call.text }}</p></div>
    <figure>
      <figcaption class="sr">{{ w.call.alt }}</figcaption>
      <div class="room" inert>
        <CallTile v-for="[name, accent, muted] in people" :key="name" :class="['lit', { talks: name === 'Sofia' }]" data-sheet="chat" :style="chatTint('', accent)" :person="person(name, accent, muted)" />
        <div class="bar"><IconButton :icon="mic" label="" variant="tonal" size="m" /><IconButton :icon="videocam" label="" variant="tonal" size="m" /><IconButton :icon="screenShare" label="" variant="tonal" size="m" /><IconButton class="end" :icon="callEnd" label="" variant="filled" size="m" width="wide" /></div>
      </div>
    </figure>
  </section>
</template>

<style scoped>
.call { --gap: 12px; z-index: 1; padding: var(--gap) var(--gap) calc(var(--over) + 28px); background: var(--c-surface-container); }
figure { margin: 0; }
.words { position: absolute; z-index: 1; display: grid; gap: 1.8vw; padding: 6vw 0 0 calc(var(--gut) - var(--gap)); }
.words .say { max-width: 14em; }
.room { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); grid-template-rows: 35vw 21vw auto; gap: var(--gap); }
.room :deep(.call-tile) { grid-column: span 3; border-radius: calc(var(--over) - var(--gap)); outline: none; background-color: var(--_f); color: var(--_ink); }
.room :deep(.call-tile__avatar) { --_size: min(56cqb, 56cqw); --_type: calc(var(--_size) * .36); border-radius: 50%; clip-path: none; letter-spacing: -.04em; }
.room :deep(.call-tile__name) { margin: 0 0 18px 18px; padding: 6px 16px; font-size: 1.0625rem; }
.room :deep(.call-tile__top) { margin: 18px 18px 0; }
.room :deep(.talks) { grid-column: 6 / -1; }
/* Who speaks: a ring inside the tile, its corner within the corner. */
.talks::after { position: absolute; inset: 10px; border: 6px solid var(--_ink); border-radius: calc(var(--over) - var(--gap) - 10px); content: ""; pointer-events: none; }
.room :deep(.talks .call-tile__name) { margin: 0 0 34px 34px; }
.bar { grid-column: 1 / -1; display: flex; justify-content: center; gap: 12px; padding: 20px 0 0; }
.bar :deep(.end) { --_bg: var(--c-error); --_fg: var(--c-on-error); }
@media (width < 1100px) { .room :deep(.call-tile:not(.talks) .call-tile__avatar) { --_size: 46cqb; translate: 0 -8cqb; } .room :deep(.call-tile__name) { margin: 0 0 12px 12px; } }
@media (width < 760px) {
  .call { --gap: 8px; }
  .words { position: static; gap: 14px; padding: 56px calc(var(--gut) - var(--gap)) 28px; }
  .room { grid-template-rows: 78vw 50vw 50vw auto; }
  .room :deep(.call-tile) { grid-column: span 6; }
  .room :deep(.call-tile__avatar) { --_size: 46cqb; translate: 0 -8cqb; }
  .room :deep(.talks) { grid-column: 1 / -1; }
  .room :deep(.talks .call-tile__avatar) { --_size: 56cqb; translate: none; }
  .room :deep(.call-tile__name) { margin: 0 0 12px 12px; }
  .room :deep(.call-tile__top) { margin: 12px 12px 0; }
  .talks::after { inset: 7px; border-width: 5px; border-radius: calc(var(--over) - var(--gap) - 7px); }
  .room :deep(.talks .call-tile__name) { margin: 0 0 24px 24px; }
}
</style>
