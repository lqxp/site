/**
 * Plays again what `qxp` really wrote on a terminal: the cells and the times of a recording (scripts/cli).
 * It plays once when it comes into view; its last picture is text already on the page.
 */
const box = document.querySelector('[data-cli]'), canvas = box.querySelector('canvas'), g = canvas.getContext('2d')
const less = matchMedia('(prefers-reduced-motion: reduce)').matches
const stop = box.querySelector('[data-stop]')
let run = 0, current = box.querySelector('[data-command][aria-pressed="true"]').dataset.command

/** Block elements as parts of a cell: x, y, width, height. */
const EIGHTHS = '▁▂▃▄▅▆▇█', LEFT = '▏▎▍▌▋▊▉'
const QUARTERS = { '▖': 4, '▗': 8, '▘': 1, '▙': 13, '▚': 9, '▛': 7, '▜': 11, '▝': 2, '▞': 6, '▟': 14, '▀': 3, '▐': 10 }
function parts(c) {
  let n = EIGHTHS.indexOf(c) + 1
  if (n) return [[0, 1 - n / 8, 1, n / 8]]
  n = LEFT.indexOf(c) + 1
  if (n) return [[0, 0, n / 8, 1]]
  if (c === '─' || c === '━') return [[0, .47, 1, c === '─' ? .06 : .12]]
  return QUARTERS[c] && [0, 1, 2, 3].filter(i => QUARTERS[c] >> i & 1).map(i => [i % 2 / 2, (i >> 1) / 2, .5, .5])
}

const wait = seconds => new Promise(r => setTimeout(r, seconds * 1000))
async function play() {
  const mine = ++run, lines = box.querySelector(`[data-last="${current}"]`), size = getComputedStyle(lines.querySelector('.pc')).display === 'none' ? 'phone' : 'pc'
  let film
  try { film = await (await fetch(`/cli/${current}-${document.documentElement.lang}-${size}.json`)).json() } catch { return }
  await document.fonts.load('560 20px "JetBrains Mono"')
  if (mine !== run) return
  const { cols, rows, colours, frames } = film, screen = lines.querySelector(`.${size}`)
  const dpr = devicePixelRatio || 1, w = Math.max(2, Math.round(screen.clientWidth * dpr / cols)), h = w * 2
  canvas.width = w * cols; canvas.height = h * rows
  g.textBaseline = 'alphabetic'
  box.classList.add('plays')
  const ink = getComputedStyle(screen).color
  function cells([at, fg, bg, style, text]) {
    let x = at % cols * w
    const y = Math.floor(at / cols) * h
    for (const c of text) {
      g.globalAlpha = 1; g.clearRect(x, y, w, h)
      if (bg) { g.fillStyle = colours[bg]; g.fillRect(x, y, w, h) }
      g.fillStyle = colours[fg] || ink; g.globalAlpha = style & 2 ? .6 : 1
      const shape = parts(c)
      if (shape) for (const [a, b, u, v] of shape) { const x0 = Math.round(a * w), y0 = Math.round(b * h); g.fillRect(x + x0, y + y0, Math.round((a + u) * w) - x0, Math.max(1, Math.round((b + v) * h) - y0)) }
      else if (c === '✓') { g.strokeStyle = g.fillStyle; g.lineWidth = w * .18; g.beginPath(); g.moveTo(x + w * .1, y + w * 1.1); g.lineTo(x + w * .4, y + w * 1.45); g.lineTo(x + w * .9, y + w * .6); g.stroke() }
      else if (c !== ' ') { g.font = `${style & 1 ? 700 : 500} ${w / .6}px "JetBrains Mono", monospace`; g.fillText(c, x, y + h * .74) }
      x += w
    }
  }
  const from = performance.now()
  for (const [t, ...changes] of frames) {
    while (performance.now() - from < t * 1000) await new Promise(requestAnimationFrame)
    if (mine !== run) return
    for (const one of changes) cells(one)
  }
  await wait(.4)
  if (mine === run) end()
}
/** The last picture, as text. */
function end() { run++; box.classList.remove('plays') }

const pick = box.querySelectorAll('[data-command]')
for (const b of pick) b.addEventListener('click', () => {
  current = b.dataset.command
  for (const o of pick) o.setAttribute('aria-pressed', o === b)
  for (const o of box.querySelectorAll('[data-last]')) o.hidden = o.dataset.last !== current
  end()
  if (!less) play()
})
stop.addEventListener('click', () => (box.classList.contains('plays') ? end() : play()))
if (!less) new IntersectionObserver(([e], seen) => { if (e.isIntersecting) { seen.disconnect(); play() } }, { threshold: .5 }).observe(box.querySelector('.screen'))
