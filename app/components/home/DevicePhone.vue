<script setup lang="ts">
import { chatTint } from '~/qx/ui/chatTint'
</script>

<template>
  <div class="phone"><div class="screen lit" data-sheet="chat" :style="chatTint('', 'copper')"><PairChat side="ana" /></div></div>
</template>

<style scoped>
.phone { width: 366px; flex: none; height: 749px; padding: 9px; border-radius: 52px; zoom: .88; background: #000; }
.screen { display: flex; flex-direction: column; height: 100%; padding-top: 8px; overflow: hidden; border-radius: 43px; }
.screen :deep(.message-list) { margin-inline: 0; }
.screen :deep(.conversation-header__back) { display: inline-flex; }
.screen :deep(.conversation-header__wide) { display: none; }
.screen :deep(.conversation-header) { padding-inline: 8px; }
.screen :deep(.composer) { padding-bottom: 14px; }
</style>
