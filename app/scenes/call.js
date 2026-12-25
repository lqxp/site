/*
 * One second of a call. Ana's voice is cut every 20 ms; each slice becomes 60 bytes, is filled to 128, then sealed: 153.
 * The columns keep their place from the voice to the ear. A silence is not sent, and it shows.
 * client/src/features/calls/tiers.ts, sdpPolicy.ts; qxp-ffi/src/call_audio.rs; one packet measured on the real core.
 */
import { C, clamp, ease, mix, part, run, write } from './engine.js'
import { PACKET } from './model.js'

const N = 50, { voice: VOICE, slot: SLOT, whole: WHOLE } = PACKET
/** How loud each slice is: two words, a pause, another. */
const QUIET = [26, 38], WORDS = [[-1, 12], [12, 26], [37.2, 51]]
const loud = Array.from({ length: N }, (_, i) => WORDS.reduce((v, [a, b]) => (i > a && i < b ? Math.sin((i - a) / (b - a) * Math.PI) ** .8 * (.7 + .3 * Math.sin(i * 2.6)) : v), 0))
const silent = i => i >= QUIET[0] && i < QUIET[1]

run((stage, words) => {
  const { g, inside, sign, label, tag } = stage
  const who = label('name'), marks = ['voice', 'slot', 'whole'].map(() => label('part')), to = words.people.map(() => label('name'))
  who.firstChild.textContent = words.names.ana
  marks.forEach((el, i) => write(el.firstChild, [words.voice, words.filled, words.sealed][i]))
  to.forEach((el, i) => { el.firstChild.textContent = i ? words.people[i] : words.names.leo })
  let L

  function measure() {
    const { P, small } = stage, pad = small ? 14 : P.w * .05, head = small ? 44 : clamp(P.h * .1, 60, 96)
    const w = P.w - 2 * pad, c = w / N
    L = { pad, x: P.x + pad, w, c, gap: Math.max(small ? 1.5 : 2, c * .2), head, top: P.y + head, h: P.h - head - pad, r: Math.min(c * .3, 6), th: who.firstChild.offsetHeight }
  }

  function draw(T) {
    const { P, small } = stage, { x, w, c, top, h, th } = L, wide = c - L.gap, unit = h / WHOLE, ana = T < 5.5
    // Each column's own progress: [its first moment, its last]; the wave runs from left to right.
    const run = (i, from, to) => { const a = from + (to - from) * .6 * i / N; return ease(part(T, a, a + (to - from) * .4)) }
    const copy = ease(part(T, 3.62, 4.1)) * (1 - ease(part(T, 5.36, 5.62))), pause = ease(part(T, 4.62, 4.95)) * (1 - ease(part(T, 5.25, 5.4)))
    const colour = ana ? C.copper : C.teal, rows = copy > 0 ? 3 : 1, lane = h / 3

    for (let r = rows - 1; r >= 0; r--) {
      // The first of the three is the one that goes on to Léo.
      const t = mix(top, top + r * lane + (small ? 26 : 44), copy), tall = mix(h, lane - (small ? 32 : 56), copy), y = t + tall, u = tall / WHOLE
      for (let i = 0; i < N; i++) {
        if (silent(i)) continue
        const a = x + i * c + L.gap / 2, block = ana ? run(i, .5, 1.12) : 1 - run(i, 6.08, 6.46)
        if (block < 1) {
          // The voice: one bar a slice, around the middle; it becomes a block of 60 bytes.
          const v = Math.max(.03, loud[i]) * h * .9, tall = mix(v, VOICE * u, block)
          g.fillStyle = colour.css; g.beginPath(); g.roundRect(a, mix(top + h / 2 - v / 2, y - VOICE * u, block), wide, tall, Math.min(wide, tall) / 2 * (1 - block)); g.fill()
          continue
        }
        const full = ana ? run(i, 1.6, 1.98) : 1 - run(i, 5.94, 6.1), sealed = ana ? run(i, 2, 2.3) : full, shut = ana ? run(i, 2.6, 3.2) : 1 - run(i, 5.58, 5.96)
        const high = (VOICE + (SLOT - VOICE) * full + (WHOLE - SLOT) * sealed) * u, band = (name, from, to) => { if (to > from) { g.fillStyle = name.css; g.fillRect(a, y - to * u, wide, (to - from) * u) } }
        if (shut < 1) { band(colour, 0, VOICE); band(C.slate, VOICE, VOICE + (SLOT - VOICE) * full); band(C.seal, SLOT, SLOT + (WHOLE - SLOT) * sealed) }
        if (shut) { g.fillStyle = C.ink.css; g.fillRect(a, y - high * shut, wide, high * shut) }
      }
      if (pause) {
        const a = x + QUIET[0] * c + L.gap / 2, b = (QUIET[1] - QUIET[0]) * c - L.gap, size = Math.min(b * .3, b * 1.45 / words.silence.length, tall * .5)
        g.fillStyle = C.blue.css; g.fillRect(a, y - tall * pause, b, tall * pause)
        inside(() => g.rect(a, y - tall, b, tall), () => sign(words.silence, 'text', 700, size, a + b / 2, y - tall / 2 + size * .33 + (1 - pause) * tall, C.ink))
      }
    }
    const above = P.y + (L.head - th) / 2
    to.forEach((el, r) => {
      if (!r && T > 5.4) tag(el, x, above, part(T, 5.66, 5.8), 1)
      else tag(el, x, top + r * lane + (small ? 26 : 44) - th - (small ? 1 : 6), part(T, 4.02, 4.15) * (1 - part(T, 5.28, 5.36)), 1)
    })
    tag(who, x, above, 1 - part(T, 3.6, 3.7), 1)
    // What each part of a column is, written over the pause.
    const mx = x + QUIET[0] * c + L.gap, y = top + h, line = marks[0].firstChild.offsetHeight
    marks.forEach((el, i) => {
      const at = [VOICE / 2, (VOICE + SLOT) / 2, (SLOT + WHOLE) / 2][i], from = [1.12, 1.98, 2.3][i]
      tag(el, mx, y - at * unit - line / 2, part(T, from, from + .15) * (1 - part(T, 2.6, 2.75)), 1)
    })
  }
  return { measure, draw, stills: [0, 1.4, 2.45, 3.4, 4.4, 5.1, 6.7], warm: [0, .7, 1.8, 2.8, 3.9, 5.05, 5.9, 6.3] }
})
