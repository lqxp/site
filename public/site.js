// The whole of what runs on this site. Without it every page still reads and works.
const root = document.documentElement
const all = (selector, from = document) => [...from.querySelectorAll(selector)]

addEventListener('click', ({ target }) => {
  if (target.closest('[data-theme-switch]')) {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'
    try { localStorage.setItem('qx-theme', root.dataset.theme) } catch {}
  }
  const copy = target.closest('[data-copy]')
  if (copy)
    navigator.clipboard.writeText(copy.closest('.code').querySelector('pre').innerText).then(() => {
      const word = copy.textContent
      copy.textContent = '✓'
      setTimeout(() => { copy.textContent = word }, 1200)
    })
})

// The handbook's search: the words are on the page.
const plain = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
const field = document.querySelector('[data-search]')
field?.addEventListener('input', () => {
  const words = plain(field.value).split(/\s+/).filter(Boolean)
  for (const page of all('[data-page]')) {
    for (const item of all('[data-text]', page)) {
      const text = item.dataset.text
      item.hidden = !words.every(word => plain(text).includes(word))
      const at = words.length && !item.hidden ? plain(text).indexOf(words[0]) : -1
      item.querySelector('small').textContent = at < 0 ? '' : `…${text.slice(Math.max(0, at - 40), at + 80)}…`
    }
    page.hidden = !page.querySelector('[data-text]:not([hidden])')
  }
  document.querySelector('[data-none]').hidden = !!document.querySelector('[data-page]:not([hidden])')
})

// Where one is in a long text.
const entries = all('.contents a')
if (entries.length) {
  const titles = all('.prose h2')
  const seen = new IntersectionObserver(() => {
    const now = titles.findLast(title => title.getBoundingClientRect().top < innerHeight * .3)
    for (const a of entries) now && a.hash === `#${now.id}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')
  }, { rootMargin: '99999px 0px -70% 0px' })
  for (const title of titles) seen.observe(title)
}
