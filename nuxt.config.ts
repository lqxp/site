import { fileURLToPath } from 'node:url'
import { languages } from './app/utils/languages'

// Before the first paint: the theme chosen earlier, else the system's. The app's colours read data-theme.
const boot = `(function(d){d.classList.add('js');var t;try{t=localStorage.getItem('qx-theme')}catch(e){}d.dataset.theme=t==='dark'||t==='light'?t:matchMedia('(prefers-color-scheme:light)').matches?'light':'dark'})(document.documentElement)`

/** Addresses of the old handbook that others may still link to. */
const moved = ['/about', '/wiki/why-qxchat-exists', '/wiki/open-source', '/wiki/join-community', '/wiki/how-it-works', '/wiki/the-technology', '/wiki/architecture', '/wiki/authentication', '/wiki/message-transport', '/wiki/phantom-protocol', '/wiki/qxcloudsync', '/wiki/signature-protocol', '/wiki/crypto-primitives', '/wiki/anti-abuse', '/wiki/protocol-changes']

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  // Pages are drawn once, at build: no framework runs in the browser. public/site.js is all there is.
  features: { inlineStyles: false, noScripts: 'production' },
  experimental: { payloadExtraction: false },
  css: ['~/qx/styles/layers.css', '~/qx/styles/tokens.css', '~/qx/styles/shapes.css', '~/qx/styles/site.css', '~/qx/styles/sheets.css', '~/qx/ui/m3/m3.css', '~/assets/site.css', '~/assets/prose.css'],
  components: [{ path: '~/components', pathPrefix: false }],

  app: {
    head: {
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'color-scheme', content: 'light dark' },
      ],
      script: [{ innerHTML: boot, tagPosition: 'head' }, { src: '/site.js', defer: true }],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/app-icon.svg' },
        { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
        { rel: 'apple-touch-icon', href: '/128x128.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'preload', href: '/fonts/sn-pro-latin.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
      ],
    },
  },

  hooks: {
    // Every page exists in every language: /security and /fr/security are one file.
    'pages:extend': (pages) => {
      const others = languages.filter(l => l !== 'en').join('|')
      for (const page of pages) page.path = `/:lang(${others})?${page.path === '/' ? '' : page.path}`
    },
  },

  nitro: {
    // The scripts of the drawings, served as they are: each page asks only for its own.
    publicAssets: [{ dir: fileURLToPath(new URL('./app/scenes', import.meta.url)), baseURL: 'scenes', maxAge: 0 }],
    prerender: { crawlLinks: true, failOnError: true, routes: ['/', '/fr', '/404', '/sitemap.xml', ...moved] },
  },
  routeRules: Object.fromEntries(moved.map(path => [path, { redirect: path === '/about' ? '/wiki/what-is-qxchat' : '/wiki' }])),
})
