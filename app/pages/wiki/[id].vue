<script setup lang="ts">
definePageMeta({ sheet: 'blue' })
const { w, to } = useWords()
const route = useRoute()
const at = handbook.findIndex(id => id === route.params.id)
if (at < 0)
  throw createError({ statusCode: 404, fatal: true })
const id = handbook[at]!
const [title, lead] = w.value.handbook.pages[id] as [string, string]
usePage(() => title, () => lead)
const part = partOf(id)
const scene = sceneOf(id)
const ways = [[handbook[at - 1], w.value.handbook.previous], [handbook[at + 1], w.value.handbook.next]] as const
</script>

<template>
  <div>
    <Scene v-if="scene" :name="scene" />
    <DocumentPage :id="id" sheet="blue" :title="title" :lead="lead">
      <template #aside>
        <nav :aria-label="w.handbook.page[0]">
          <h2><NuxtLink :to="to('/wiki')">{{ w.handbook.page[0] }}</NuxtLink></h2>
          <h3>{{ w.handbook.parts[part][0] }}</h3>
          <ul><li v-for="page in handbookParts[part]" :key="page"><NuxtLink :to="to(`/wiki/${page}`)">{{ w.handbook.pages[page][0] }}<i v-if="sceneOf(page)" class="moves">{{ w.moves.tag }}</i></NuxtLink></li></ul>
        </nav>
      </template>
      <template #after>
        <nav class="ways" :aria-label="`${w.handbook.previous}, ${w.handbook.next}`">
          <template v-for="[page, label] in ways" :key="label"><NuxtLink v-if="page" :to="to(`/wiki/${page}`)"><span>{{ label }}</span><strong>{{ w.handbook.pages[page][0] }}</strong></NuxtLink></template>
        </nav>
      </template>
    </DocumentPage>
  </div>
</template>

<style scoped>
nav h2 { margin: 0; font-size: 1rem; }
nav h2 a, li a { display: flex; align-items: center; min-height: 44px; padding: 6px 14px; border-radius: 22px; text-decoration: none; }
nav h2 a { font-weight: 700; }
h3 { margin: 8px 0 4px; padding-inline: 14px; color: var(--c-on-surface-variant); font-size: 1rem; font-weight: 600; }
ul { margin: 0 0 24px; padding: 0; list-style: none; }
li a { font-weight: 540; }
nav:not(.ways) a:hover { background: var(--c-surface-container-high); }
a[aria-current="page"] { background: var(--c-surface-container-high); font-weight: 680; }
nav:not(.ways) a:focus-visible { outline-offset: -4px; }
@media (width < 1000px) { h3 { display: none; } }
.ways { display: flex; flex-wrap: wrap; }
.ways a { flex: 1 1 24rem; padding: clamp(36px, 4vw, 80px) var(--gut); text-decoration: none; }
.ways a + a { text-align: end; }
.ways a:hover { background: var(--_soft); }
.ways a:active { background: var(--_strong); }
.ways a:focus-visible { outline-offset: -16px; }
.ways span { display: block; color: var(--_quiet); font-size: 1.25rem; font-weight: 620; }
strong { font-size: clamp(min(2.2rem, 11vw), 5vw, 6.4rem); font-weight: 720; line-height: 1.02; letter-spacing: -.038em; text-wrap: balance; }
</style>
