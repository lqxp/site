<script setup lang="ts">
/** The six pages whose drawing moves, as sheets that lie on one another like stairs. */
const { w, to } = useWords()
const colours = { message: 'copper', verify: 'teal', call: 'blue', keys: 'olive', stored: 'slate', group: 'gold' } as const
const ways = (Object.keys(colours) as SceneName[]).map(name => ({ name, tint: colours[name], id: handbook.find(id => sceneOf(id) === name)! }))
</script>

<template>
  <ul class="scene-ways">
    <li v-for="({ name, tint, id }, n) in ways" :key="name" :data-tint="tint" :style="{ '--i': n }">
      <NuxtLink :to="to(`/wiki/${id}`)"><strong>{{ w.handbook.pages[id][0] }}</strong><span>{{ w.moves.pages[name] }}</span></NuxtLink>
    </li>
  </ul>
</template>

<style src="~/assets/scene.css"></style>
<style scoped>
.scene-ways { margin: 0; padding: 0 0 calc(2 * var(--over)); overflow: clip; list-style: none; }
li { position: relative; isolation: isolate; margin: 0 0 calc(-1 * var(--over)) calc(var(--i) * 4.6vw); border-radius: var(--over) 0 0 0; transition: margin-left var(--m-expressive-default-spatial-duration) var(--m-expressive-default-spatial); }
/* Each sheet goes on down to the floor, behind the next ones. */
li::before { content: ''; position: absolute; z-index: -1; inset: var(--over) 0 -300vh; background: var(--_f); }
a { display: flex; align-items: baseline; justify-content: space-between; gap: 8px 48px; padding: clamp(22px, 2.3vw, 46px) var(--gut) calc(clamp(22px, 2.3vw, 46px) + var(--over)); text-decoration: none; }
strong { font-size: clamp(min(1.9rem, 9.5vw), 4.2vw, 5.4rem); font-weight: 720; line-height: 1; letter-spacing: -.035em; text-wrap: balance; }
span { flex: 0 1 17em; font-size: clamp(1.0625rem, 1.35vw, 1.6rem); font-weight: 540; line-height: 1.3; }
li:hover, li:hover::before { background: var(--_soft); }
li:hover { margin-left: calc(var(--i) * 4.6vw - min(var(--i), 1) * 2vw); }
a:focus-visible { border-radius: var(--over) 0 0 0; outline-offset: -8px; }
@media (width < 1000px) { li, li:hover { margin-left: 0; border-radius: var(--over) var(--over) 0 0; } a { display: block; } span { display: block; margin-top: 8px; } }
@media (prefers-reduced-motion: reduce) { li { transition: none; } }
</style>
