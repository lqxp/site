<script setup lang="ts">
const { w } = useWords()
usePage(() => `QxChat · ${w.value.hero.title.join(' ')}`, () => w.value.hero.text, true)
</script>

<template>
  <div>
    <ActHero />
    <ActChats />
    <ActCall />
    <ActVerify />
    <ActTimer />
    <ActServer />
    <ActWhy />
    <ActEnd />
  </div>
</template>
