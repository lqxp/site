/*
 * The two keys of a chat become eight words, the same on both screens. The object is the wall of eight bars.
 * Each step of a moment is written in T, the moment reached in the page.
 */
import { C, clamp, ease, mix, part, run, along } from './engine.js'
import { KEYS } from './model.js'

const pairs = hex => hex.match(/../g)
/** The lower fingerprint comes first: Ana's, then the one between, then Léo's. */
const ANA = KEYS.ana.words, LEO = KEYS.leo.words, OTHER = KEYS.between.words

/** 0: keys, 1: eight words, 2: one wall on each side; back to 1 at the end. */
const SPLIT = [[0, 0], [1.6, 0], [2.2, 1], [7, 1]]
/** How far the rows of both screens have joined, in rows. */
const JOIN = [[0, 0], [2.55, 0], [3.25, 9], [3.62, 9], [3.9, 0], [5.75, 0], [6.35, 9], [7, 9]]

run((stage, words) => {
  const { g, sign, inside, label, tag } = stage
  const names = [label('name'), label('name')]
  names[0].firstChild.textContent = words.names.ana; names[1].firstChild.textContent = words.names.leo
  let L

  function measure() {
    const { P, small, snap } = stage
    const head = small ? 34 : clamp(P.h * .075, 40, 72), pad = small ? 12 : P.w * .045
    const tile = snap(Math.min((P.w - 2 * pad) / 8, (P.h - 2 * head - pad) / 8.4))
    const top = P.y + head, high = P.h - head - pad
    L = { pad, head, tile, top, row: high / 8, x: P.x + pad, w: P.w - 2 * pad, gap: small ? 4 : Math.max(5, P.h * .009), size: 0 }
    L.th = names[0].firstChild.offsetHeight
  }
  /** The size at which the longest word fits a bar. */
  const fit = (w, h) => Math.min(h * .56, w / 5.6)

  function bar(x, y, w, h, colour, text, size, up = 0, r = Math.min(h * .24, 22)) {
    g.fillStyle = colour.css; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill()
    if (text && up < 1) inside(() => g.rect(x, y, w, h), () => sign(text, 'text', 640, size, x + w / 2, y + h / 2 + size * .33 + ease(up) * h, C.ink))
  }

  /** The two keys, 32 squares each, which close into a slab. */
  function keys(T) {
    const { P } = stage, { tile, x, w, row, gap, top } = L
    const close = ease(part(T, .4, .8)), grow = ease(part(T, .78, 1.12)), cut = ease(part(T, 1.05, 1.3))
    ;[[KEYS.ana, C.copper], [KEYS.leo, C.teal]].forEach(([{ key, words: four }, colour], who) => {
      const x0 = P.x + P.w / 2 - 4 * tile, y0 = P.y + P.h / 2 + (who ? .35 : -4.35) * tile + (stage.small ? 6 : 0)
      const at = [mix(x0, x, grow), mix(y0, top + who * 4 * row, grow), mix(8 * tile, w, grow), mix(4 * tile, 4 * row - gap, grow)]
      if (close < 1) pairs(key).forEach((byte, i) => {
        const s = tile - mix(Math.max(3, tile * .07), -.6, close), bx = x0 + (i & 7) * tile, by = y0 + (i >> 3) * tile
        g.fillStyle = colour.css; g.beginPath(); g.roundRect(bx, by, s, s, tile * .18 * (1 - close)); g.fill()
        // The bytes sink, a row after the other.
        const down = ease(part(T, .3 + (i >> 3) * .05, .55 + (i >> 3) * .05))
        if (down < 1) inside(() => g.rect(bx, by, s, s), () => sign(byte, 'bytes', 560, tile * .46, bx + s / 2, by + s / 2 + tile * .165 + down * tile, C.ink))
      })
      else if (!cut) bar(...at, colour, '', 0, 0, mix(0, 22, grow))
      else four.forEach((word, i) => bar(x, top + (who * 4 + i) * row, w, row - gap * cut, colour, word, fit(w, row), 1 - part(T, 1.08 + i * .06, 1.28 + i * .06), Math.min(row * .24, 22) * cut))
    })
  }

  /** Two screens; between them, nobody, or somebody. */
  function walls(T) {
    const { P, H, small } = stage, { x, w, row, gap, top } = L
    const split = along(SPLIT, T), join = along(JOIN, T), end = ease(part(T, 6.2, 6.6))
    const wide = mix(gap, w * (small ? .15 : .17), ease(part(T, 3.75, 4.05)) * (1 - ease(part(T, 5.35, 5.75))))
    const half = (w - wide) / 2, one = mix(w, half, split), h = row - gap
    const inn = ease(part(T, 4.12, 4.6)) * (1 - ease(part(T, 5.3, 5.65)))
    // Their rows no longer meet: Léo's slips down by a third of a bar.
    const slip = i => ease(part(T, 4.7 + i * .035, 4.95 + i * .035)) * (1 - ease(part(T, 5.25, 5.45)))
    const size = mix(fit(w, row), fit((w - gap) / 2 - (small ? 8 : 0), row), split * (1 - end)) * (inn || wide > gap ? mix(1, half / ((w - gap) / 2), part(wide, gap, w * .16)) : 1)

    // Léo's screen slides out from behind Ana's.
    for (const side of split > 0 ? [1, 0] : [0]) {
      const left = side ? x + w - one : x, own = side ? [...ANA, ...LEO] : [...ANA, ...LEO], theirs = side ? [...OTHER, ...LEO] : [...ANA, ...OTHER]
      inside(() => g.rect(side ? left - .5 : P.x, P.y, side ? P.x + P.w - left + 1 : left + one - P.x + .5, P.h), () => {
        for (let i = 0; i < 8; i++) {
          const y = top + i * row, off = side * slip(i) * row * .32, swapped = own[i] !== theirs[i], colour = i < 4 ? C.copper : C.teal
          const push = swapped ? inn : 0, dir = side ? 1 : -1
          if (push < 1) bar(left + dir * push * (one + wide), y + off, one, h, colour, join > i ? '' : own[i], size)
          if (push > 0) bar(left - dir * (1 - push) * (one + wide), y + off, one, h, C.seal, theirs[i], size)
        }
      })
    }
    // Row by row, the same word on both sides makes one bar.
    if (split === 1) for (let i = 0; i < 8; i++) {
      const k = ease(clamp(join - i))
      if (!k) continue
      g.fillStyle = (i < 4 ? C.copper : C.teal).css
      const mid = x + w / 2, reach = h * .5 * k
      g.fillRect(x + half - reach, top + i * row + h * (1 - k) / 2, wide + 2 * reach, h * k)
      // When the screens become one wall, Léo's word sinks into the bar, then Ana's slides to the middle: never two words on each other.
      const y = top + i * row, word = [...ANA, ...LEO][i], down = clamp(end * 3), at = (w - half) / 2 * (1 - clamp(end * 1.5 - .5))
      inside(() => g.rect(x, y, w, h), () => {
        sign(word, 'text', 640, size, mid - at, y + h / 2 + size * .33, C.ink)
        if (down < 1) sign(word, 'text', 640, size, mid + (w - half) / 2, y + h / 2 + size * .33 + down * h, C.ink)
      })
    }
    // The one in between, as high as the screen.
    const rise = ease(part(T, 3.85, 4.15)) * (1 - ease(part(T, 5.4, 5.7)))
    if (rise > 0) { g.fillStyle = C.seal.css; g.fillRect(x + half + gap, P.y + P.h * (1 - rise), wide - 2 * gap, P.h * rise + 1) }
  }

  function draw(T) {
    const { P, small } = stage, { x, w, tile } = L
    inside(() => g.roundRect(P.x, P.y, P.w, P.h, P.r), () => (T < 1.6 ? keys : walls)(T))
    // The names: over each key, then over each screen.
    const y0 = P.y + P.h / 2 + (small ? 6 : 0), kx = P.x + P.w / 2 - 4 * tile, on = 1 - part(T, .3, .45), side = part(T, 2.05, 2.2) * (1 - part(T, 6.1, 6.25))
    names.forEach((el, i) => {
      if (T < 1.5) tag(el, kx, i ? y0 + 4.35 * tile + (small ? 2 : 6) : y0 - 4.35 * tile - L.th - (small ? 2 : 6), on, i ? -1 : 1)
      else tag(el, i ? x + w - el.firstChild.offsetWidth : x, P.y + (L.head - L.th) / 2 + 1, side, 1)
    })
  }
  return { measure, draw, stills: [0, 1.5, 2.4, 3.4, 4.65, 5.15, 6.9], warm: [0, .7, 1.2, 2, 3, 4.3, 5, 6.4] }
})
