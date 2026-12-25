import { languages, localePath, pages } from '~~/app/utils/languages'

const at = (lang: typeof languages[number], page: string) => `https://getqxchat.com${localePath(lang, page)}`

export default defineEventHandler((event) => {
  setHeader(event, 'content-type', 'application/xml')
  const urls = pages.flatMap(page => languages.map(lang => `<url><loc>${at(lang, page)}</loc>${languages.map(l => `<xhtml:link rel="alternate" hreflang="${l}" href="${at(l, page)}"/>`).join('')}</url>`))
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
})
