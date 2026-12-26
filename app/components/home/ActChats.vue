<script setup lang="ts">
import MessageList from '~/qx/features/chat/MessageList.vue'
import ComposerBar from '~/qx/features/chat/ComposerBar.vue'
import type { Accent } from '~/qx/features/chat/types'
import Avatar from '~/qx/ui/Avatar.vue'
import { chatTint } from '~/qx/ui/chatTint'
import { initialsOf } from '~/qx/utils/initials'

const { w } = useWords()
/** From the lowest step to the highest, round the wheel; the last one goes on as the page of the group. */
const steps = computed(() => {
  const c = w.value.chat
  const [lan, sofia, ivan, family, noah, yann] = c.rows
  return [sofia!, yann!, ivan!, [c.ana, c.pair.at(-1)![1], 'teal'], noah!, family!, lan!].map(([name, text, accent]) => ({ name: name!, text: text!, accent: accent as Accent }))
})
const [noah, leo, sofia, ivan, ana, yann] = [member('Noah', 'green'), member('Léo', 'copper'), member('Sofia', 'rose'), member('Ivan', 'blue'), member('Ana', 'teal'), member('Yann', 'slate')]
const everyone = [noah, leo, sofia, ana, yann, ivan]
const messages = computed(() => {
  const { poll, replies } = w.value.chat
  const cable = message(leo, true, replies.cable, at(14, 6) + 1, { reactions: [reaction('👍', 3)], receipt: { tick: 'read', seenBy: [noah, sofia, ivan, ana, yann] } })
  return [
    message(noah, false, { kind: 'poll', poll: { question: poll.question, multi: false, totalVotes: 6, voted: true, closed: false, canClose: false, options: [
      { label: poll.options[0]!, votes: 1, mine: false, voters: [ivan] },
      { label: poll.options[1]!, votes: 4, mine: true, voters: [leo, sofia, ana] },
      { label: poll.options[2]!, votes: 1, mine: false, voters: [yann] },
    ] } }, at(13, 58)),
    message(leo, true, replies.date, at(14, 6)),
    cable,
    message(ivan, false, replies.long, at(14, 7), { ...answering(cable), reactions: [reaction('😂', 4, true)] }),
    message(ana, false, replies.pizza, at(14, 19)),
    message(yann, false, replies.mine, at(14, 20), { reactions: [reaction('❤️', 5, true)] }),
  ]
})
</script>

<template>
  <section class="act chats">
    <h2 class="big">{{ w.colours.title[0] }}<br>{{ w.colours.title[1] }}</h2>
    <ul class="steps">
      <li v-for="(s, i) in steps" :key="s.name" class="lit" data-sheet="chat" :style="{ ...chatTint('', s.accent), '--i': i }">
        <span class="letters" aria-hidden="true">{{ initialsOf(s.name) }}</span>
        <strong>{{ s.name }}</strong>
        <span class="last">{{ s.text }}</span>
      </li>
    </ul>
    <div class="group lit" data-sheet="chat" :style="chatTint('', 'amber')">
      <h2 class="big"><template v-for="line in w.group.title" :key="line">{{ line }}<br></template></h2>
      <div class="faces" aria-hidden="true"><Avatar v-for="p in everyone" :key="p.id" :name="p.displayName" :accent="p.accent" size="xl" /></div>
      <figure>
        <figcaption class="sr">{{ w.group.alt }}</figcaption>
        <div class="page" inert>
          <MessageList :messages="messages" label="" loaded />
          <ComposerBar label="" model-value="" :max-bytes="4000" attachments voice />
        </div>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.chats { z-index: 0; padding-inline: 0; padding-bottom: 0; background: var(--c-surface); }
.chats > h2 { position: relative; z-index: 1; padding-inline: var(--gut); }
.steps { --r: var(--over); display: grid; --w: calc((100% - 2 * var(--gut)) / 7); grid-template-columns: calc(var(--gut) + var(--w)) repeat(5, var(--w)) 1fr; align-items: end; height: clamp(360px, 36vw, 430px); margin: -76px 0 0; padding: 0; list-style: none; }
li { position: relative; z-index: var(--i); display: flex; flex-direction: column; height: calc(40% + var(--i) * 10%); margin-left: calc(-1 * var(--r)); padding: 20px calc(var(--r) + 6px) 0 20px; border-radius: var(--r) var(--r) 0 0; }
li:first-child { margin-left: 0; padding-left: var(--gut); border-start-start-radius: 0; }
li:last-child { border-start-end-radius: 0; }
.letters { font-size: clamp(2.25rem, 4.6vw, 3.5rem); font-weight: 720; line-height: 1; letter-spacing: -.05em; }
strong { margin-top: 10px; font-size: var(--t-lead); font-weight: 700; line-height: 1.15; }
.last { margin-top: .4em; color: var(--_quiet); font-size: var(--t-note); font-weight: 520; line-height: 1.3; text-wrap: balance; }
/* Where the last step becomes the page: hollow, as where a message meets its edge. */
li:last-child::before { position: absolute; right: 100%; bottom: 0; width: var(--r); height: var(--r); background: radial-gradient(circle at 0 0, transparent calc(var(--r) - .5px), var(--_f) var(--r)); content: ""; }
.group { position: relative; z-index: 7; display: grid; grid-template: auto 1fr / minmax(0, 5fr) minmax(0, 7fr); gap: var(--col); margin-top: -1px; padding: clamp(24px, 4vw, 48px) var(--gut) calc(var(--over) + var(--pad)); }
.faces { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; align-self: end; }
.faces > .avatar { --_size: 100%; --_type: clamp(2.25rem, 3vw, 3.25rem); aspect-ratio: 1; height: auto; border-radius: 50%; clip-path: none; letter-spacing: -.04em; }
figure { grid-area: 1 / 2 / 3; margin: 0; }
/* The app at 85 %, as in the first act. */
.page { zoom: .85; }
.page :deep(.message-list) { margin-inline: 0; }
.page :deep(.composer) { padding: 12px 0 0; }
@media (width < 1100px) { .faces { grid-template-columns: repeat(3, minmax(0, 1fr)); } .faces > .avatar { --_type: 1.5rem; } .steps { height: 430px; } li { padding: 16px calc(var(--r) + 2px) 0 14px; } }
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .steps { view-timeline: --stair; }
    li { animation: climb linear backwards; animation-timeline: --stair; animation-range: entry 0% entry 90%; }
    @keyframes climb { from { translate: 0 calc(var(--i) * 9%); } }
  }
}
@media (width < 760px) {
  .steps { display: block; height: auto; margin-top: 32px; }
  li, li:first-child, li:last-child { display: grid; grid-template-columns: 60px 1fr; align-content: start; column-gap: 14px; height: calc(5.125rem + var(--r)); margin: 0 0 calc(-1 * var(--r)); padding: 16px var(--gut) 0; border-radius: var(--r) var(--r) 0 0; }
  li:last-child { margin: 0; }
  li:last-child::before { content: none; }
  .letters { grid-row: 1 / 3; align-self: center; font-size: min(2.125rem, 9vw); }
  strong { margin: 0; align-self: end; }
  .last { overflow: hidden; margin: 2px 0 0; text-overflow: ellipsis; white-space: nowrap; }
  li { animation: none; }
  .page { zoom: 1; }
  .group { display: block; padding: 28px 8px calc(var(--over) + 28px); }
  .group h2 { padding: 0 calc(var(--gut) - 8px); }
  .faces { display: flex; gap: 0; margin: 24px 0 28px; padding: 0 calc(var(--gut) - 8px); }
  .faces > .avatar { --_type: 1.25rem; flex: 1; margin-inline-end: -6px; box-shadow: 0 0 0 4px var(--_f); }
}
</style>
