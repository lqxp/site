<script setup lang="ts">
import MaterialSymbol from '~/qx/ui/icons/MaterialSymbol.vue'
import { search } from '~/qx/ui/icons/symbols'

definePageMeta({ sheet: 'blue' })
const { lang, w, to } = useWords()
usePage(() => w.value.handbook.page[0]!, () => w.value.handbook.page[1]!)
const parts = computed(() => (Object.keys(handbookParts) as HandbookPart[]).map(part => ({
  part,
  words: w.value.handbook.parts[part],
  pages: handbookParts[part].map(id => ({ id, words: w.value.handbook.pages[id], text: readDocument(id, lang.value) })),
})))
</script>

<template>
  <div>
    <section class="act" data-sheet="blue">
      <h1 class="huge">{{ w.handbook.page[0] }}</h1>
      <p class="say">{{ w.handbook.text }}</p>
      <!-- The words to search are on this page: nothing is asked of the server. -->
      <label class="field"><MaterialSymbol :icon="search" /><input type="search" autocomplete="off" spellcheck="false" :aria-label="w.handbook.search" :placeholder="w.handbook.search" data-search></label>
      <p class="none say" role="status" data-none hidden>{{ w.handbook.none }}</p>
      <div class="alive" data-idle><h2>{{ w.moves.six.join(' ') }}</h2><SceneWays /></div>
      <article v-for="{ part, words, pages } in parts" :id="part" :key="part" data-part>
        <div><h2>{{ words[0] }}</h2><p>{{ words[1] }}</p></div>
        <ul>
          <li v-for="page in pages" :key="page.id" :data-page="`${page.words.join(' ')} ${page.text.before}`">
            <NuxtLink :to="to(`/wiki/${page.id}`)">{{ page.words[0] }}<i v-if="sceneOf(page.id)" class="moves">{{ w.moves.tag }}</i><small>{{ page.words[1] }}</small></NuxtLink>
            <!-- Where the words are, once somebody searches. -->
            <ul :lang="page.text.lang"><li v-for="s in page.text.sections" :key="s.id" :data-text="`${page.words[0]} ${s.title} ${s.text}`" hidden><a :href="to(`/wiki/${page.id}`) + `#${s.id}`">{{ s.title }}<small /></a></li></ul>
          </li>
        </ul>
      </article>
    </section>
  </div>
</template>

<style scoped>
.act { padding: clamp(36px, 5vw, 96px) 0 calc(var(--over) + 40px); }
h1, .say { padding-inline: var(--gut); }
.say { margin-top: .8em; }
.field { display: flex; align-items: center; gap: 18px; margin: clamp(32px, 3.6vw, 72px) var(--gut) clamp(48px, 5vw, 96px); padding-inline: clamp(20px, 2.2vw, 40px); border-radius: 48px; background: var(--sheet-ink); color: var(--sheet-on-ink); }
.field:focus-within { outline: 4px solid var(--sheet-ink); outline-offset: 4px; }
.field :deep(svg) { flex: none; width: 32px; height: 32px; }
input { width: 100%; min-width: 0; height: clamp(68px, 6vw, 96px); padding: 0; border: 0; outline: 0; background: none; color: inherit; font: 560 clamp(1.25rem, 2vw, 2rem) var(--font); }
input::placeholder { color: inherit; opacity: .68; }
input::-webkit-search-cancel-button { display: none; }
:root:not(.js) .field { display: none; }
:root:not(.js) .say { margin-bottom: 2em; }
.none { margin: 0 0 2em; }
.alive h2 { padding-inline: var(--gut); margin-bottom: clamp(24px, 2.6vw, 52px); }
article { position: relative; margin-top: 0; display: grid; grid-template-columns: 7fr 5fr; gap: 24px 48px; align-items: start; padding: clamp(36px, 4vw, 80px) var(--gut); background: var(--_strong); }
article:nth-of-type(even) { background: var(--_soft); }
[hidden] { display: none !important; }
h2 { font-size: clamp(min(2.5rem, 12.5vw), 6vw, 7.6rem); font-weight: 720; line-height: .98; letter-spacing: -.04em; text-wrap: balance; }
h2 + p { max-width: 24em; margin-top: 1em; font-size: clamp(1.2rem, 1.6vw, 1.9rem); font-weight: 520; line-height: 1.36; }
ul { margin: 0 -16px; padding: 0; list-style: none; }
ul ul { margin: 0 0 0 20px; }
li a { display: block; padding: 11px 16px; border-radius: 24px; font-size: 1.1875rem; font-weight: 620; line-height: 1.4; text-decoration: none; }
li a:hover { background: color-mix(in srgb, var(--_ink) 10%, transparent); }
li a:active { background: color-mix(in srgb, var(--_ink) 16%, transparent); }
small { display: block; color: var(--_quiet); font-size: 1rem; font-weight: 500; }
small:empty { display: none; }
@media (width < 1000px) { article { grid-template-columns: 1fr; } }
</style>
