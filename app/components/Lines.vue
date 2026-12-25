<script setup lang="ts">
defineProps<{ of: string[] }>()
</script>

<template>
  <template v-for="(line, i) in of" :key="line"><br v-if="i">{{ line }}</template>
</template>
