<script setup lang="ts">
/** A drawing that follows the reader's scroll, one text for each moment. Without script, the texts and what they show. */
const props = defineProps<{ name: SceneName }>()
const { lang } = useWords()
const scene = computed(() => readScene(props.name, lang.value))
useHead({ script: [{ src: `/scenes/${props.name}.js`, type: 'module', defer: true }], link: [{ rel: 'modulepreload', href: '/scenes/engine.js' }] })
</script>

<template>
  <section class="scene" :class="`scene-${name}`" :data-words="JSON.stringify(scene.data)" :aria-label="scene.moments[0]!.texts[0]!.text">
    <div class="ruler" />
    <div class="story" :style="{ '--last': scene.moments.length - 1 }">
      <template v-for="(m, n) in scene.moments" :key="n">
        <div v-if="!n || m.colour !== scene.moments[n - 1]!.colour" class="place" :data-tint="m.colour" :style="{ '--n': n }" aria-hidden="true"><div v-if="!m.bare" class="panel" /></div>
        <div class="moment" :data-tint="m.colour" :data-tone="m.tone" :style="{ '--n': n }">
          <h2 :data-text="m.texts[0]!.template">{{ m.texts[0]!.text }}</h2>
          <div class="view"><div class="art" aria-hidden="true"><div v-if="!m.bare" class="panel" /><canvas /></div></div>
          <p :data-text="m.texts[1]!.template">{{ m.texts[1]!.text }}</p>
          <p class="alt" :data-text="m.texts[2]!.template">{{ m.texts[2]!.text }}</p>
          <a v-if="!n" class="skip-text" href="#text">{{ scene.skip }}</a>
        </div>
      </template>
      <div class="stage"><div class="view"><div class="art" aria-hidden="true"><canvas /></div></div></div>
    </div>
  </section>
</template>

<style src="~/assets/scene.css"></style>
