const origin = 'https://getqxchat.com'

/** What a search engine and a shared link show of a page. */
export function usePage(title: () => string, description: () => string, whole = false) {
  const { lang, to, path } = useWords()
  const name = () => (whole ? title() : `${title()} · QxChat`)
  const url = to(path.value)
  useSeoMeta({
    title: name, description, ogTitle: name, ogDescription: description, ogUrl: origin + url, ogType: 'website', ogSiteName: 'QxChat',
    ogLocale: lang.value, ogImage: `${origin}/og-${lang.value}.jpg`, ogImageWidth: 1200, ogImageHeight: 630, ogImageAlt: 'QxChat', twitterCard: 'summary_large_image',
  })
  useHead({ link: [
    { rel: 'canonical', href: origin + url },
    ...languages.map(l => ({ rel: 'alternate' as const, type: 'text/html', hreflang: l, href: origin + localePath(l, path.value) })),
    { rel: 'alternate', type: 'text/html', hreflang: 'x-default', href: origin + path.value },
  ] })
}
