<script setup lang="ts">
definePageMeta({ sheet: 'red' })
const { w, to } = useWords()
usePage(() => w.value.compare.page[0]!, () => w.value.compare.page[1]!)
const dave = 'https://discord.com/blog/every-voice-and-video-call-on-discord-is-now-end-to-end-encrypted'
/** Where each answer of app/words was read, question by question. Change `read` there when they are read again. */
const sources: Record<keyof typeof w.value.compare.questions[number]['answers'], string>[] = [
  { Discord: 'https://discord.com/privacy', Element: 'https://element.io/en/help', QxChat: '/wiki/account', Signal: 'https://signal.org/blog/phone-number-privacy-usernames/', Telegram: 'https://telegram.org/privacy', WhatsApp: 'https://www.whatsapp.com/legal/privacy-policy?lang=en' },
  { Discord: dave, Element: 'https://matrix.org/blog/2020/05/06/cross-signing-and-end-to-end-encryption-by-default-is-here/', QxChat: '/wiki/what-is-protected', Signal: 'https://signal.org/legal/', Telegram: 'https://core.telegram.org/api/end-to-end', WhatsApp: 'https://blog.whatsapp.com/end-to-end-encryption' },
  { Discord: dave, Element: 'https://github.com/element-hq/element-call', QxChat: '/wiki/calls', Signal: 'https://signal.org/legal/', Telegram: 'https://telegram.org/faq', WhatsApp: 'https://blog.whatsapp.com/end-to-end-encryption' },
  { Discord: 'https://discord.com/privacy', Element: 'https://element-hq.github.io/synapse/latest/message_retention_policies.html', QxChat: '/wiki/what-is-stored', Signal: 'https://signal.org/legal/', Telegram: 'https://telegram.org/privacy', WhatsApp: 'https://www.whatsapp.com/legal/privacy-policy?lang=en' },
  { Discord: 'https://discord.com/terms', Element: 'https://element-hq.github.io/synapse/latest/setup/installation.html', QxChat: '/wiki/self-hosting', Signal: 'https://signal.org/legal/', Telegram: 'https://telegram.org/faq', WhatsApp: 'https://www.whatsapp.com/legal/terms-of-service?lang=en' },
  { Discord: 'https://github.com/discord/dave-protocol', Element: 'https://github.com/element-hq/synapse', QxChat: links.server, Signal: 'https://github.com/signalapp/Signal-Server', Telegram: 'https://telegram.org/faq', WhatsApp: 'https://www.whatsapp.com/legal/terms-of-service?lang=en' },
  { Discord: dave, Element: 'https://matrix.org/blog/2022/05/16/independent-public-audit-of-vodozemac-a-native-rust-reference-implementation-of-matrix-end-to-end-encryption/', QxChat: '/wiki/what-is-protected#audit', Signal: 'https://signal.org/blog/spqr/', Telegram: 'https://core.telegram.org/techfaq/UoL-ETH-4a-proof', WhatsApp: 'https://engineering.fb.com/2026/01/27/security/rust-at-scale-security-whatsapp/' },
  { Discord: 'https://discord.com/download', Element: 'https://apps.apple.com/app/id1631335820', QxChat: '/wiki/what-is-qxchat', Signal: 'https://signal.org/download/', Telegram: 'https://telegram.org/apps', WhatsApp: 'https://apps.apple.com/app/id310633997' },
]
const looks = [['lit', 'gold'], ['deep', 'blue'], ['lit', 'green'], ['deep', 'ink'], ['lit', 'blue'], ['deep', 'green'], ['lit', 'red'], ['deep', 'blue']]
const site = (url: string) => new URL(url).hostname.replace('www.', '')
</script>

<template>
  <div>
    <section class="act first" data-sheet="red">
      <h1 class="huge"><Lines :of="w.compare.title" /></h1>
      <p class="say">{{ w.compare.text }}</p>
    </section>
    <section v-for="({ ask, answers }, q) in w.compare.questions" :key="ask" class="act ask" :class="looks[q]![0]" :data-sheet="looks[q]![1]">
      <h2>{{ ask }}</h2>
      <dl>
        <div v-for="(answer, name) in answers" :key="name">
          <dt>{{ name }}</dt>
          <dd>
            <p>{{ answer }}</p>
            <NuxtLink v-if="sources[q]![name].startsWith('/')" :to="to(sources[q]![name])">{{ w.compare.handbook }}, {{ w.compare.read }}</NuxtLink>
            <a v-else :href="sources[q]![name]" rel="noopener">{{ site(sources[q]![name]) }}, {{ w.compare.read }}</a>
          </dd>
        </div>
      </dl>
    </section>
    <section class="act behind" data-sheet="red">
      <h2 class="huge"><Lines :of="w.compare.behind" /></h2>
      <dl><div v-for="[what, why] in w.compare.weak" :key="what"><dt>{{ what }}</dt><dd>{{ why }}</dd></div></dl>
      <p class="say note"><a :href="links.mail">{{ w.compare.note }}</a></p>
    </section>
  </div>
</template>

<style scoped>
.first { padding-block: clamp(36px, 5vw, 96px) calc(var(--over) + clamp(40px, 5vw, 96px)); }
.first .say { margin-top: 1.1em; }
.ask { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 32px 48px; align-items: start; padding-block: clamp(48px, 5vw, 100px) calc(var(--over) + clamp(40px, 4.4vw, 88px)); }
.ask[data-sheet="ink"] { color: var(--sheet-on-ink); }
.ask h2 { position: sticky; top: 40px; font-size: clamp(min(2.5rem, 12.5vw), 4.9vw, 6.2rem); font-weight: 720; line-height: 1; letter-spacing: -.04em; text-wrap: balance; }
dl { margin: 0; }
.ask dl { margin-right: calc(-1 * var(--gut)); }
.ask dl div { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: 2px 32px; align-items: baseline; padding: clamp(18px, 1.7vw, 34px) var(--gut) clamp(6px, .6vw, 12px) clamp(20px, 2.2vw, 44px); background: var(--_soft); }
.ask dl div:nth-child(even) { background: var(--_strong); }
.ask[data-sheet="ink"] dl div { background: color-mix(in srgb, currentColor 6%, transparent); }
.ask[data-sheet="ink"] dl div:nth-child(even) { background: color-mix(in srgb, currentColor 12%, transparent); }
.ask dl div:first-child { border-radius: var(--over) 0 0 0; }
.ask dl div:last-child { border-radius: 0 0 0 var(--over); }
.ask dt { font-size: clamp(min(1.6rem, 9vw), 2.3vw, 3rem); font-weight: 700; line-height: 1.1; letter-spacing: -.03em; }
dd { margin: 0; }
.ask dd p { font-size: clamp(1.15rem, 1.45vw, 1.75rem); font-weight: 560; line-height: 1.35; text-wrap: pretty; }
.ask dd a { display: inline-flex; align-items: center; min-height: 48px; font-size: clamp(1rem, 1.05vw, 1.25rem); font-weight: 520; text-decoration-color: color-mix(in srgb, currentColor 40%, transparent); text-underline-offset: .22em; }
.ask dd a:hover, .note a:hover { text-decoration-color: currentColor; }
.behind { padding-inline: 0; }
.behind h2, .note { padding-inline: var(--gut); }
.behind dl { margin: clamp(40px, 5vw, 100px) 0 0; }
.behind dl div { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 8px 48px; align-items: baseline; padding: clamp(20px, 2.2vw, 44px) var(--gut); background: var(--_soft); }
.behind dl div:nth-child(even) { background: var(--_strong); }
.behind dt { font-size: clamp(min(2rem, 10vw), 4.2vw, 5.4rem); font-weight: 700; line-height: 1.04; letter-spacing: -.036em; text-wrap: balance; }
.behind dd { font-size: clamp(1.15rem, 1.5vw, 1.8rem); font-weight: 540; line-height: 1.38; }
.note { margin-top: 2em; }
.note a { text-decoration-color: color-mix(in srgb, currentColor 40%, transparent); text-underline-offset: .22em; }
@media (width < 1000px) {
  .ask, .behind dl div { grid-template-columns: minmax(0, 1fr); }
  .ask h2 { position: static; }
  .ask dl { margin-left: calc(-1 * var(--gut)); }
  .ask dl div { padding-left: var(--gut); }
  .ask dl div:first-child, .ask dl div:last-child { border-radius: 0; }
}
@media (width < 600px) { .ask dl div { grid-template-columns: minmax(0, 1fr); gap: 6px; } }
</style>
