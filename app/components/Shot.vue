<script setup lang="ts">
/** A screen of the app, in the page's language and theme. The one of the other theme is not fetched. */
import type { Words } from '~/words/en'
const props = defineProps<{ name: keyof Words['shots'], device: Device, only?: 'dark' | 'light', eager?: boolean }>()
const { lang, w } = useWords()
const { width, height } = shots[props.device]
</script>

<template>
  <span class="shot" :class="device"><img v-for="theme in only ? [only] : themes" :key="theme" :class="only ? '' : theme" :src="`/shots/${name}-${device}-${theme}-${lang}.webp`" :alt="w.shots[name]" :width="width" :height="height" :loading="eager ? undefined : 'lazy'"></span>
</template>

<style scoped>
.shot { display: block; overflow: hidden; border-radius: clamp(14px, 1.7vw, 30px); }
.phone { aspect-ratio: 390 / 844; border-radius: clamp(26px, 2.6vw, 46px); }
img { display: block; width: 100%; height: auto; }
:root[data-theme="light"] .dark, :root:not([data-theme="light"]) .light { display: none; }
</style>
