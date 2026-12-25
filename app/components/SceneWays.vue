<script setup lang="ts">
/** The six pages whose drawing moves, as sheets that lie on one another like stairs. */
const { w, to } = useWords()
const colours = { message: 'blue', verify: 'teal', call: 'red', keys: 'leaf', stored: 'slate', group: 'teal' } as const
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
.scene-ways { --step-in: 3.4vw; margin: 0; padding: 0 0 calc(2 * var(--over)); overflow: clip; list-style: none; }
li { position: relative; isolation: isolate; margin: 0 0 calc(-1 * var(--over)) calc(var(--i) * var(--step-in)); border-radius: var(--over) 0 0 0; transition: margin-left var(--m-expressive-default-spatial-duration) var(--m-expressive-default-spatial); }
/* Each sheet goes on down to the floor, behind the next ones. */
li::before { content: ''; position: absolute; z-index: -1; inset: var(--over) 0 -300vh; background: var(--_f); }
a { display: flex; align-items: baseline; justify-content: space-between; gap: 4px 48px; padding: 20px var(--gut) calc(20px + var(--over)); text-decoration: none; }
strong { font-size: var(--t-show); font-weight: 720; line-height: 1.1; letter-spacing: -.03em; text-wrap: balance; }
span { flex: 0 1 19em; font-weight: 520; line-height: 1.35; }
li:hover, li:hover::before { background: var(--_soft); }
li:hover { margin-left: calc(var(--i) * var(--step-in) - min(var(--i), 1) * 1.4vw); }
a:focus-visible { border-radius: var(--over) 0 0 0; outline-offset: -8px; }
@media (width < 1000px) { li, li:hover { margin-left: 0; border-radius: var(--over) var(--over) 0 0; } a { display: block; } span { display: block; margin-top: 4px; } }
@media (prefers-reduced-motion: reduce) { li { transition: none; } }
</style>
