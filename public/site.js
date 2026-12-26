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
    navigator.clipboard.writeText(copy.closest('.code, [data-copied]').querySelector('pre, blockquote').innerText).then(() => {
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
  const holds = text => words.every(word => plain(text).includes(word))
  for (const page of all('[data-page]')) {
    for (const item of all('[data-text]', page)) {
      const text = item.dataset.text
      item.hidden = !words.length || !holds(text)
      const at = item.hidden ? -1 : plain(text).indexOf(words[0])
      item.querySelector('small').textContent = at < 0 ? '' : `…${text.slice(Math.max(0, at - 40), at + 80)}…`
    }
    page.hidden = !holds(page.dataset.page) && !page.querySelector('[data-text]:not([hidden])')
  }
  document.querySelector('[data-idle]').hidden = words.length > 0
  for (const part of all('[data-part]')) part.hidden = !part.querySelector('[data-page]:not([hidden])')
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

// The menu leaves when you read down and comes back when you go up.
let before = scrollY
addEventListener('scroll', () => {
  const y = Math.max(0, scrollY)
  if (Math.abs(y - before) < 6 && y > 64) return
  document.documentElement.dataset.nav = y > before && y > 160 ? 'away' : 'here'
  before = y
}, { passive: true })
