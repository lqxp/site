<script setup lang="ts">
definePageMeta({ sheet: 'red' })
const { w, to } = useWords()
usePage(() => w.value.compare.page[0]!, () => w.value.compare.page[1]!)
/** Where each line of app/words was read, in the same order. Last read on 25 December 2026. */
const sources: Record<keyof typeof w.value.compare.facts, string[]> = {
  Discord: Array(2).fill('https://discord.com/blog/every-voice-and-video-call-on-discord-is-now-end-to-end-encrypted'),
  Element: ['https://matrix.org/blog/2020/05/06/cross-signing-and-end-to-end-encryption-by-default-is-here/', 'https://element-hq.github.io/synapse/latest/setup/installation.html'],
  QxChat: [to('/security'), to('/wiki/self-hosting'), to('/security')],
  Signal: ['https://signal.org/', 'https://signal.org/blog/phone-number-privacy-usernames/', 'https://github.com/signalapp/Signal-Server'],
  Telegram: ['https://core.telegram.org/api/end-to-end', 'https://telegram.org/faq'],
  WhatsApp: Array(3).fill('https://www.whatsapp.com/legal/privacy-policy?lang=en'),
}
</script>

<template>
  <div>
    <section class="act" data-sheet="red">
      <h1 class="huge"><Lines :of="w.compare.title" /></h1>
      <p class="say">{{ w.compare.text }}</p>
      <article v-for="(facts, name) in w.compare.facts" :key="name">
        <h2>{{ name }}</h2>
        <ul><li v-for="(fact, i) in facts" :key="fact"><a :href="sources[name][i]" rel="noopener">{{ fact }}</a></li></ul>
      </article>
      <p class="say note"><a :href="links.mail">{{ w.compare.note }}</a></p>
    </section>
  </div>
</template>

<style scoped>
.act { padding: clamp(36px, 5vw, 96px) 0 calc(var(--over) + clamp(40px, 5vw, 96px)); }
h1, .say { padding-inline: var(--gut); }
.say { margin-top: 1.1em; }
.say + article { margin-top: clamp(48px, 6.4vw, 128px); }
article { display: grid; grid-template-columns: 5fr 7fr; gap: 16px 48px; padding: clamp(28px, 3.2vw, 64px) var(--gut); background: var(--_strong); }
article:nth-of-type(even) { background: var(--_soft); }
h2 { font-size: clamp(min(2.7rem, 13.5vw), 6.4vw, 8rem); font-weight: 720; line-height: .95; letter-spacing: -.042em; }
ul { display: grid; align-content: center; margin: 0; padding: 0; list-style: none; }
li a { display: block; padding: 11px 0; font-size: clamp(1.2rem, 1.7vw, 2rem); font-weight: 560; line-height: 1.35; text-decoration-color: color-mix(in srgb, currentColor 35%, transparent); text-decoration-thickness: 2px; text-underline-offset: .22em; }
li a:hover, .note a:hover { text-decoration-color: currentColor; }
.note { margin-top: 2.4em; }
.note a { text-decoration-color: color-mix(in srgb, currentColor 35%, transparent); text-underline-offset: .22em; }
@media (width < 1000px) { article { grid-template-columns: 1fr; } }
</style>
