<script setup lang="ts">
/**
 * The one place chat screens get emoji from: a glyph, the composer's picker
 * or the reaction picker. The animated renderer and picker replace these
 * three here and nowhere else.
 */
import Emoji from "~/qx/ui/Emoji.vue";
import EmojiPicker from "~/qx/features/chat/EmojiPicker.vue";
import { useI18n } from "~/qx/composables/useI18n";

const props = withDefaults(defineProps<{ emoji?: string; picker?: "composer" | "reaction" | null }>(), { emoji: "", picker: null });
const emit = defineEmits<{ pick: [emoji: string] }>();
const { t } = useI18n();
</script>

<template>
  <EmojiPicker v-if="props.picker === 'composer'" @pick="emit('pick', $event)" />
  <EmojiPicker v-else-if="props.picker === 'reaction'" class="reaction-picker" data-reaction-picker :label="t('shell.reactions.picker')" @pick="emit('pick', $event)" />
  <Emoji v-else :emoji="props.emoji" />
</template>
