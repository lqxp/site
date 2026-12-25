import en, { type Words } from '~/words/en'
import fr from '~/words/fr'

export const words: Record<Language, Words> = { en, fr }

/** The language of the page, from its address: /fr/… is French, no prefix is English. */
export function useWords() {
  const route = useRoute()
  const lang = computed(() => (languages.find(l => l === route.params.lang) ?? 'en'))
  const path = computed(() => route.path.replace(new RegExp(`^/${lang.value}(?=/|$)`), '').replace(/(.)\/$/, '$1') || '/')
  return {
    lang,
    w: computed(() => words[lang.value]),
    /** The address of a page of the site, in this language. */
    to: (page: string) => localePath(lang.value, page),
    others: computed(() => languages.filter(l => l !== lang.value).map(l => ({ lang: l, name: words[l].name, to: localePath(l, path.value === '/404' ? '/' : path.value) }))),
    path,
  }
}
