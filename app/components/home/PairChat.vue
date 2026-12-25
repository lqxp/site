<script setup lang="ts">
import ConversationHeader from '~/qx/features/chat/ConversationHeader.vue'
import MessageList from '~/qx/features/chat/MessageList.vue'
import ComposerBar from '~/qx/features/chat/ComposerBar.vue'

/** The same discussion, seen by one or the other. */
const props = defineProps<{ side: 'ana' | 'leo' }>()
const { w } = useWords()
const who = computed(() => ({ ana: member(w.value.chat.ana, 'teal'), leo: member(w.value.chat.leo, 'copper') }))
const friend = computed(() => who.value[props.side === 'ana' ? 'leo' : 'ana'])
const messages = computed(() => w.value.chat.pair.map(([from, text, minute, emoji], i) =>
  message(who.value[from], from === props.side, text || voiceNote(8), at(14, minute) + i, emoji ? { reactions: [reaction(emoji, 1, from !== props.side)] } : {})))
</script>

<template>
  <ConversationHeader :name="friend.displayName" avatar-src="" :accent="friend.accent" trust="verified" calls searchable />
  <MessageList :messages="messages" label="" :authors="false" loaded />
  <ComposerBar label="" model-value="" :max-bytes="4000" attachments voice />
</template>
