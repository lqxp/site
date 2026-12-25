<script setup lang="ts">
import AppFrame from '~/qx/shell/AppFrame.vue'
import ConversationList from '~/qx/features/chat/ConversationList.vue'
import type { Accent, ConversationSummary } from '~/qx/features/chat/types'
import { chat, call, home, people, settings } from '~/qx/ui/icons/symbols'
import { chatTint } from '~/qx/ui/chatTint'
import { useI18n } from '~/qx/composables/useI18n'

const { w } = useWords()
const { t } = useI18n()
const items = computed(() => [
  { id: 'chats', label: t('shell.nav.chats'), icon: chat, badge: 3 },
  { id: 'ker', label: 'Kêr', icon: home },
  { id: 'calls', label: t('shell.nav.calls'), icon: call },
  { id: 'people', label: t('shell.nav.people'), icon: people },
  { id: 'settings', label: t('shell.settings.title'), icon: settings, end: true },
])
const row = (id: string, title: string, lastText: string, accent: Accent, minutes: number, more: Partial<ConversationSummary> = {}): ConversationSummary => ({
  id, title, lastText, accent, avatarSrc: '', state: 'active', verified: false, lastUnsupported: false, lastAttachment: null, lastAtMs: at(14, 32) - minutes * 60_000, unread: 0, ...more,
})
const rows = computed(() => {
  const c = w.value.chat
  const [lan, ...rest] = c.rows.map(([title, text, accent, kind], i) => row(title!, title!, text!, accent as Accent, 12 + i * 47, { kind: kind ? 'group' : 'direct', verified: i === 2 }))
  return [row('ana', c.ana, c.pair.at(-1)![1], 'teal', -1, { verified: true }), { ...lan!, unread: 1 }, { ...rest[0]!, unread: 2 }, ...rest.slice(1)]
})
</script>

<template>
  <AppFrame class="computer" model-value="chats" :items="items" :bar-items="[]" :text="{ nav: '', newChat: '', newChannel: '' }" list-label="" detail-label="" detail-open :tint="chatTint('', 'teal')" :me="{ name: w.chat.leo, src: '', accent: 'copper', status: 'online' }">
    <template #list><ConversationList :conversations="rows" active-id="ana" :title="t('shell.nav.chats')" label="" /></template>
    <template #detail><PairChat side="leo" /></template>
  </AppFrame>
</template>
