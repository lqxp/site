// The languages the site exists in. A new one: its code here, its words in app/words, its texts in content/<code>.
export const languages = ['en', 'fr'] as const
export type Language = typeof languages[number]

/** Every page but the 404, as the sitemap lists them. */
export const pages = ['/', '/download', '/security', '/security/report', '/wiki', '/wiki/what-is-qxchat', '/wiki/self-hosting', '/contribute', '/compare', '/press', '/privacy', '/terms', '/legal']

/** English has no prefix. */
export const localePath = (lang: Language, path: string) => (lang === 'en' ? path : `/${lang}${path === '/' ? '' : path}`)
