<script setup lang="ts">
/** A text to read at length: colour round it, a calm ground under it. */
const props = defineProps<{ id: string, title: string, lead: string, date?: string, sheet: string }>()
const { lang, w } = useWords()
const text = computed(() => readDocument(props.id, lang.value, w.value.handbook.copy))
</script>

<template>
  <article id="text" class="act frame" :data-sheet="sheet" tabindex="-1">
    <header>
      <h1 class="big">{{ title }}</h1>
      <p class="say">{{ lead }}</p>
      <p v-if="date" class="date">{{ date }}</p>
    </header>
    <div class="paper">
      <aside>
        <slot name="aside" />
        <nav v-if="text.sections.length" class="contents" :aria-label="w.handbook.contents">
          <h2>{{ w.handbook.contents }}</h2>
          <ol><li v-for="s in text.sections" :key="s.id"><a :href="`#${s.id}`">{{ s.title }}</a></li></ol>
        </nav>
      </aside>
      <details v-if="text.sections.length" class="fold">
        <summary>{{ w.handbook.contents }}</summary>
        <ol><li v-for="s in text.sections" :key="s.id"><a :href="`#${s.id}`">{{ s.title }}</a></li></ol>
      </details>
      <div>
        <p v-if="text.lang !== lang" class="only">{{ w.handbook.english }}</p>
        <!-- eslint-disable-next-line vue/no-v-html -- our own files, rendered at build -->
        <div class="prose" :lang="text.lang" v-html="text.html" />
      </div>
    </div>
    <slot name="after" />
  </article>
</template>

<style scoped>
.frame { outline: none; padding: clamp(24px, 3.6vw, 48px) 0 calc(var(--over) + 12px); }
header { padding: 0 var(--gut) clamp(32px, 3.6vw, 48px); }
h1 { max-width: 18em; }
.say { margin-top: .7em; }
.date { margin-top: 1.4em; color: var(--_quiet); font-size: var(--t-note); font-weight: 550; }
.paper { display: grid; grid-template-columns: 16rem minmax(0, 36rem); gap: clamp(48px, 9vw, 128px); margin-inline: clamp(0px, 1vw, 16px); padding: 64px calc(var(--gut) - clamp(0px, 1vw, 16px)); border-radius: calc(var(--over) - 4px); background: var(--c-surface); color: var(--c-on-surface); }
aside { position: sticky; top: 88px; align-self: start; max-height: calc(100dvh - 112px); overflow-y: auto; scrollbar-width: thin; margin-inline-start: -14px; font-size: var(--t-note); }
.contents h2 { margin: 0 0 8px; padding-inline: 14px; font-size: var(--t-note); font-weight: 700; }
ol { margin: 0 0 24px; padding: 0; list-style: none; }
li a { display: flex; align-items: center; min-height: 40px; padding: 6px 14px; border-radius: 20px; color: var(--c-on-surface-variant); font-weight: 540; line-height: 1.3; text-decoration: none; }
li a:hover { background: var(--c-surface-container-high); color: var(--c-on-surface); }
li a:active { background: var(--c-surface-container-highest); }
li a:focus-visible { outline-offset: -4px; }
li a[aria-current] { background: var(--c-surface-container-high); color: var(--c-on-surface); font-weight: 680; }
.fold { display: none; }
.only { margin: 0 0 1.6em; color: var(--c-on-surface-variant); }
@media (width < 1000px) {
  .paper { grid-template-columns: minmax(0, 40rem); justify-content: center; gap: 28px; margin: 0; padding: 28px var(--gut) 64px; border-radius: var(--over); }
  aside { position: static; max-height: none; margin: 0; }
  .contents { display: none; }
  aside:not(:has(ul)) { display: none; }
  aside :deep(ul) { display: none; }
  .fold { display: block; border-radius: 24px; background: var(--c-surface-container-high); }
  .fold summary { min-height: 56px; padding: 15px 20px; border-radius: 24px; font-weight: 680; cursor: pointer; }
  .fold ol { margin: 0; padding: 0 6px 12px; }
  .fold li a { min-height: 48px; }
}
</style>
