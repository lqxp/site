/**
 * The scroll-driven scenes at the top of some handbook pages. The place reached
 * in the page is the only clock: nothing plays by itself, and it all goes back
 * when the reader does. Each scene is one small file that draws on a canvas.
 *
 * T is the moment reached: 3 when the fourth text has just landed.
 * With less motion asked, each moment gets a drawing of its own beside its text.
 */
export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v)
export const part = (v, a, b) => clamp((v - a) / (b - a))
export const ease = v => v * v * (3 - 2 * v)
export const mix = (a, b, k) => a + (b - a) * k
export const geo = (a, b, k) => a * (b / a) ** k
/** Progress along [moment, value] points, held between two equal values. */
export function along(path, T) {
  let i = 1
  while (i < path.length - 1 && T > path[i][0]) i++
  const [a, x] = path[i - 1], [b, y] = path[i]
  return mix(x, y, ease(part(T, a, b)))
}

const root = document.documentElement
const NAMES = ['ink', 'on-ink', 'on-surface', 'surface', 'still', 'quiet', 'copper', 'copper-ink', 'teal', 'teal-ink', 'olive', 'blue', 'green', 'gold', 'slate', 'red', 'seal', 'gold-ink']
const FACES = { text: '"SN Pro"', bytes: '"JetBrains Mono"' }
/** The page's colours: { css, rgb } by name. */
export const C = {}

function colours() {
  const css = getComputedStyle(document.querySelector('.scene'))
  const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
  for (const name of NAMES) {
    const v = css.getPropertyValue(`--s-${name}`).trim()
    probe.fillStyle = v; probe.fillRect(0, 0, 1, 1)
    C[name] = { css: v, rgb: [...probe.getImageData(0, 0, 1, 1).data].slice(0, 3) }
  }
}
export const blend = (a, b, k) => (k <= 0 ? a.css : k >= 1 ? b.css : `rgb(${a.rgb.map((v, i) => Math.round(mix(v, b.rgb[i], k)))})`)

export const show = (el, on) => { if (el.on !== on) { el.on = on; el.style.visibility = on ? 'inherit' : 'hidden' } }
export function place(el, x, y, w, h) {
  el.style.transform = `translate(${x}px,${y}px)`
  if (w !== undefined) { el.style.width = `${w}px`; el.style.height = `${h}px` }
}
/** Writes `**12** bytes` with its bold parts, always as text. */
export function write(el, text) {
  if (el.text === text) return
  el.text = text
  el.replaceChildren(...text.split('**').map((s, i) => { if (!(i % 2)) return s; const b = document.createElement('b'); b.textContent = s; return b }))
}

/** One canvas and the labels over it. */
function stage(view, still) {
  const canvas = view.querySelector('canvas'), g = canvas.getContext('2d')
  let face
  const s = {
    view, g, still,
    /** A label over the drawing; its text slides out of its own edge. */
    label(name) {
      const el = document.createElement('div'), inside = document.createElement('span')
      el.className = `label ${name}`; el.append(inside); view.querySelector('.art').append(el)
      return el
    },
    /** Puts a label at (x, y), shown up to `k`, coming from below (1) or above (-1). */
    tag(el, x, y, k, from = 1) {
      show(el, k > .06)
      if (k > .06) { place(el, x, y); el.firstChild.style.transform = `translateY(${from * (1 - ease(k)) * 101}%)` }
    },
    /** Text at any size from one font: a new font for every size costs milliseconds. */
    sign(text, font, weight, size, x, y, colour) {
      const wanted = `${weight} 100px ${FACES[font]}`
      if (face !== wanted) g.font = face = wanted
      const k = size / 100 * s.dpr
      g.fillStyle = colour.css ?? colour
      g.setTransform(k, 0, 0, k, x * s.dpr, y * s.dpr); g.fillText(text, 0, 0); s.reset()
    },
    reset() { g.setTransform(s.dpr, 0, 0, s.dpr, 0, 0) },
    /** Draws inside a shape only. */
    inside(shape, draw) { const was = face; g.save(); g.beginPath(); shape(); g.clip(); draw(); g.restore(); face = was },
    measure() {
      s.dpr = Math.min(3, devicePixelRatio || 1)
      s.W = view.clientWidth; s.H = view.clientHeight
      const w = Math.round(s.W * s.dpr), h = Math.round(s.H * s.dpr)
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
      s.small = still || innerWidth < 760
      /** The white panel, in the canvas. */
      if (still) s.P = { x: 10, y: 10, w: s.W - 20, h: s.H - 20, r: 26 }
      else {
        const panel = document.querySelector('.scene .place .panel'), v = view.getBoundingClientRect(), base = panel.parentElement.getBoundingClientRect(), p = panel.getBoundingClientRect()
        s.P = { x: p.left - v.left, y: p.top - base.top, w: p.width, h: p.height, r: parseFloat(getComputedStyle(panel).borderTopLeftRadius) }
      }
      face = ''
    },
    clear() { s.reset(); g.clearRect(0, 0, s.W, s.H); face = ''; g.textAlign = 'center'; g.textBaseline = 'alphabetic' },
    snap: v => Math.round(v * s.dpr) / s.dpr,
    down: v => Math.max(1, Math.floor(v * s.dpr)) / s.dpr,
  }
  return s
}

/**
 * Starts the scene of the page. `make(stage, words, changed)` gives { measure(), draw(T), stills, warm }:
 * the moments drawn with less motion, and those drawn once before the first scroll.
 */
export async function run(make) {
  const scene = document.querySelector('.scene'), story = scene.querySelector('.story'), words = JSON.parse(scene.dataset.words)
  const less = matchMedia('(prefers-reduced-motion: reduce)')
  less.addEventListener('change', () => location.reload())
  scene.querySelector('.skip-text').addEventListener('click', (e) => {
    // At once: the page would otherwise roll through the whole scene.
    const to = document.querySelector(e.currentTarget.hash)
    e.preventDefault(); to.scrollIntoView({ behavior: 'instant' }); to.focus({ preventScroll: true })
  })
  await Promise.all(['470 20px "SN Pro"', '560 20px "JetBrains Mono"'].map(f => document.fonts.load(f, 'On 4F')))

  const views = [...story.querySelectorAll(less.matches ? '.moment .view' : '.stage .view')].map(view => ({ s: stage(view, less.matches) }))
  let top, step, over, last, sheets, waiting = false

  /** Top edge of a sheet. The page moves it; on a phone, the drawing's comes a little faster, to meet its text. */
  const edge = (T, n) => clamp((n - T) * step * (less.matches ? 1e6 : innerWidth < 760 ? 1.75 : 1), 0, innerHeight)
  function corners(T) {
    const small = innerWidth < 760
    for (const el of sheets) {
      const own = clamp((el.n - T) * step, 0, innerHeight), at = small && el.matches('.moment') ? own : edge(T, el.n), q = Math.round(Math.min(over, at * .7))
      const d = small ? Math.round((at - own) * 2) / 2 : 0
      if (el.d !== d) el.style.transform = d ? `translateY(${d}px)` : ''
      el.d = d
      if (el.q !== q) { el.q = q; el.style.borderRadius = `${q}px ${q}px 0 0` }
    }
  }
  const where = () => clamp((scrollY - top) / step, 0, story.querySelectorAll('.moment').length)
  function frame() {
    waiting = false
    if (less.matches) { if (last === undefined) views.forEach(({ s, scene }, n) => { s.clear(); scene.draw(scene.stills[n]) }); last = 0; return }
    const T = where()
    if (T === last) return
    const t = performance.now()
    views[0].s.clear(); views[0].scene.draw(last = T); corners(T)
    story.spent?.push(performance.now() - t)
  }
  const ask = () => { if (!waiting) { waiting = true; requestAnimationFrame(frame) } }
  function refresh() { last = undefined; ask() }
  let ready = false
  /** Measures everything again; a page not laid out yet is measured when it is (ResizeObserver). */
  function again() {
    if (views.some(({ s }) => s.view.clientHeight < 60)) return
    if (!ready) for (const v of views) v.scene = make(v.s, words, () => { for (const w of views) w.scene.measure(); refresh() })
    colours()
    top = scrollY + story.getBoundingClientRect().top
    // An unseen block, as wide as the sheets' corners and as high as one moment.
    const ruler = scene.querySelector('.ruler')
    over = ruler.offsetWidth
    step = ruler.offsetHeight
    sheets = less.matches ? [] : [...story.querySelectorAll(innerWidth < 760 ? '.place, .place + .moment' : '.place, .moment')].filter(el => (el.n = +el.style.getPropertyValue('--n')))
    for (const { s, scene } of views) { Object.assign(s, { edge, over, step }); s.measure(); scene.measure() }
    // Every part once before the first scroll, so that none is slow the first time it shows.
    if (!ready && !less.matches) for (const t of views[0].scene.warm) { views[0].s.clear(); views[0].scene.draw(t) }
    ready = true
    refresh()
  }
  again()
  addEventListener('scroll', () => ready && ask(), { passive: true })
  const seen = new ResizeObserver(again)
  for (const { s } of views) seen.observe(s.view)
  new MutationObserver(again).observe(root, { attributeFilter: ['data-theme'] })
  document.fonts.addEventListener('loadingdone', again)
  story.at = T => (T === undefined ? where() : scrollTo({ top: top + T * step, behavior: 'instant' }))
}
