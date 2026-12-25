import { createHash } from 'node:crypto'

const note = `<!--
  Hello, source reader.
  This page loads nothing from other hosts: fonts, pictures and scripts are ours.
  The code: https://github.com/lqxp/site
-->`

// The pages are static files, so the policy travels in them. Every inline script is named by its hash.
export default defineNitroPlugin((nitro) => {
  nitro.hooks.hook('render:html', (html) => {
    const all = [...html.head, ...html.bodyPrepend, ...html.body, ...html.bodyAppend].join('')
    const hashes = [...all.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)]
      .filter(([, attrs, code]) => code && !/type="application\/(ld\+)?json"/.test(attrs!))
      .map(([, , code]) => `'sha256-${createHash('sha256').update(code!).digest('base64')}'`)
    const policy = [
      `default-src 'none'`,
      `script-src 'self' ${[...new Set(hashes)].join(' ')}`,
      `style-src 'self'`,
      `style-src-attr 'unsafe-inline'`, // the app's components carry a chat's colour in one
      `img-src 'self'`,
      `font-src 'self'`,
      `media-src 'self'`,
      `connect-src 'self'`,
      `manifest-src 'self'`,
      `base-uri 'none'`,
      `form-action 'none'`,
    ].join('; ')
    if (!import.meta.dev)
      html.head.unshift(`<meta http-equiv="Content-Security-Policy" content="${policy}">`)
    html.head.unshift(note)
    // Cloudflare hides mail addresses behind a script of its own unless told not to: ours work without one.
    html.bodyPrepend.unshift('<!--email_off-->')
    html.bodyAppend.push('<!--/email_off-->')
  })
})
