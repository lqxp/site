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
.call { --gap: 12px; z-index: 1; background: var(--c-surface-container); }
figure { margin: 0; }
.words { position: absolute; z-index: 1; }
.words .say { max-width: 17em; margin-top: .9em; }
.room { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); grid-template-rows: clamp(260px, 28vw, 330px) clamp(150px, 16vw, 190px) auto; gap: var(--gap); }
.room :deep(.call-tile) { grid-column: span 3; border-radius: calc(var(--over) - var(--gap)); outline: none; background-color: var(--_f); color: var(--_ink); }
.room :deep(.call-tile__avatar) { --_size: min(50cqb, 50cqw); --_type: calc(var(--_size) * .36); border-radius: 50%; clip-path: none; letter-spacing: -.04em; }
.room :deep(.call-tile__name) { inset-block: auto 0; margin: 0 0 12px 12px; padding: 4px 12px; font-size: var(--t-note); }
.room :deep(.call-tile__top) { margin: 12px 12px 0; }
.room :deep(.talks) { grid-column: 6 / -1; }
/* Who speaks: a ring inside the tile, its corner within the corner. */
.talks::after { position: absolute; inset: 8px; border: 4px solid var(--_ink); border-radius: calc(var(--over) - var(--gap) - 8px); content: ""; pointer-events: none; }
.room :deep(.talks .call-tile__name) { margin: 0 0 24px 24px; }
.bar { grid-column: 1 / -1; display: flex; justify-content: center; gap: 12px; padding: 20px 0 0; }
.bar :deep(.end) { --_bg: var(--c-error); --_fg: var(--c-on-error); }
@media (width < 760px) {
  .call { --gap: 8px; padding-inline: var(--gap); }
  .words { position: static; padding: 0 calc(var(--gut) - var(--gap)) 28px; }
  .room { grid-template-rows: 60vw 40vw 40vw auto; }
  .room :deep(.call-tile) { grid-column: span 6; }
  .room :deep(.call-tile__avatar) { --_size: 46cqb; translate: 0 -8cqb; }
  .room :deep(.talks) { grid-column: 1 / -1; }
  .room :deep(.talks .call-tile__avatar) { --_size: 52cqb; translate: none; }
}
</style>
