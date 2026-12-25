/*
 * The two public keys of X-Wing at their true sizes, 32 bytes a row: one row of X25519, 37 of ML-KEM-768.
 * Each gives 32 bytes of secret; the key of the chat is made of both. One of them opens: the other still holds.
 */
import { along, blend, C, clamp, ease, mix, part, run, write } from './engine.js'
import { KEM } from './model.js'

const N = 32, ROWS = KEM / N

run((stage, words) => {
  const { g, inside, sign, label, tag } = stage
  const names = [label('part'), label('part')]
  names.forEach((el, i) => write(el.firstChild, [words.old, words.recent][i]))
  let L

  function measure() {
    const { P, small, snap, down } = stage, pad = small ? 14 : P.w * .05, foot = small ? 52 : clamp(P.h * .11, 76, 120)
    // The keys at their true size: 38 rows of squares and a space between the two.
    const cell = down(Math.min((P.w - 2 * pad) / N, (P.h - 2 * pad - foot) / (ROWS + 2)))
    L = { pad, cell, foot, x: snap(P.x + (P.w - cell * N) / 2), y: snap(P.y + pad + foot), th: names[0].firstChild.offsetHeight, wx: P.x + pad, ww: P.w - 2 * pad, hy: P.y + pad, hh: P.h - 2 * pad }
  }

  function draw(T) {
    const { P, small, dpr } = stage, { cell, x, y, wx, ww, hy, hh, th, foot } = L
    const line = Math.max(1, Math.round((small ? 2 : 4) * dpr)) / dpr, thin = Math.max(1, Math.round(cell * .13 * dpr)) / dpr
    // 32 tall stripes, then one row of squares, then half of the panel.
    const down = ease(part(T, .5, .95)), half = ease(part(T, 1.85, 2.3)), meet = along([[0, 0], [2.65, 0], [3.25, 1], [3.6, 1], [3.95, 0], [5.6, 0], [6.15, 1], [7, 1]], T)
    const stripe = (box, i, colour, from = 0, to = 1) => { const c = box.w / N, s = c - box.gap; g.fillStyle = colour; g.fillRect(box.x + i * c + box.gap / 2, box.y + box.h * from, s, box.h * (to - from)) }
    const full = { x: wx, y: hy + foot, w: ww, h: hh - foot, gap: line }, low = (hh - (small ? 8 : 14)) / 2
    const row = { x, y, w: cell * N, h: cell - thin, gap: thin }, up = { x: wx, y: hy, w: ww, h: low, gap: line }, below = { x: wx, y: hy + hh - low, w: ww, h: low, gap: line }
    const between = (a, b, k) => Object.fromEntries(Object.keys(a).map(n => [n, mix(a[n], b[n], k)]))

    // Who opens: first the old one, by a quantum computer; then the recent one, by a flaw.
    const quantum = ease(part(T, 4.1, 4.5)) * (1 - ease(part(T, 4.68, 4.9))), flaw = ease(part(T, 5, 5.3)) * (1 - ease(part(T, 5.45, 5.65)))
    if (T < 1.85 || half < 1) {
      // The blind: 37 rows come down, then fold into one.
      const shown = part(T, .85, 1.35) * ROWS, fold = half
      const first = { x, y: y + 2 * cell, w: cell * N, h: cell - thin, gap: thin }, lead = between(first, below, fold)
      for (let r = Math.ceil(shown) - 1; r >= 1; r--) {
        const at = first.y + r * cell * (1 - fold), k = clamp(shown - r)
        if (at > lead.y + lead.h || !fold) for (let i = 0; i < N; i++) { g.fillStyle = C.teal.css; g.fillRect(x + i * cell + thin / 2, at - (1 - ease(k)) * cell, cell - thin, cell - thin) }
      }
      if (shown > 0) for (let i = 0; i < N; i++) stripe(lead, i, C.teal.css)
      for (let i = 0; i < N; i++) stripe(between(between(full, row, down), up, half), i, C.copper.css)
    } else {
      // The two secrets slide into each other; where they lie together, there is one key.
      const reach = (hh - low) * meet, a = { ...up, y: hy + reach / 2 }, b = { ...below, y: hy + hh - low - reach / 2 }
      const spread = (hh - low) * ease(part(meet, .7, 1)) / 2
      for (let i = 0; i < N; i++) {
        const open = (k, i) => ease(clamp(k * 1.6 - i / N * .6))
        for (const [box, colour, k] of [[a, C.copper, quantum], [b, C.teal, flaw]]) stripe(box, i, blend(colour, C.still, open(k, i)))
      }
      if (a.y + low > b.y) {
        const top = b.y - spread, tall = a.y + low - b.y + 2 * spread, k = ease(part(meet, .72, 1)), size = Math.min(ww * .5, hh * .5)
        g.fillStyle = C.ink.css; g.fillRect(wx + line / 2, top, ww - line, tall)
        if (k) inside(() => g.rect(wx, top, ww, tall), () => sign(words.one, 'text', 760, size, wx + ww / 2, hy + hh / 2 + size * .27 + (1 - k) * hh * .7, C['on-ink']))
        if (k) inside(() => g.rect(wx, top, ww, tall), () => sign(words.unit, 'text', 640, size * .2, wx + ww / 2, hy + hh / 2 + size * .54 + (1 - k) * hh * .7, C['on-ink']))
      }
    }

    const top = P.y + L.pad
    if (T < 2) {
      tag(names[0], x + (wx - x) * (1 - down), top + (foot - th) / 2 - (small ? 4 : 8), 1 - part(T, 1.72, 1.85), 1)
      tag(names[1], x + cell * N - names[1].firstChild.offsetWidth, top + (foot - th) / 2 - (small ? 4 : 8), part(T, 1.1, 1.25) * (1 - part(T, 1.72, 1.85)), 1)
    } else {
      const on = part(T, 2.25, 2.4) * (1 - part(T, 2.62, 2.75)) + part(T, 3.95, 4.1) * (1 - part(T, 5.55, 5.65))
      names.forEach((el, i) => tag(el, wx + (small ? 12 : 24), (i ? below.y : up.y) + (small ? 12 : 24), on, 1))
    }
    names.forEach(el => el.classList.toggle('patch', T >= 2))
    write(names[1].firstChild, T < 2 ? words.recent : words.secret)
  }
  return { measure, draw, stills: [0, 1.5, 2.5, 3.4, 4.6, 5.38, 6.8], warm: [0, .7, 1.4, 2.1, 3, 4.4, 5.3, 6] }
})
