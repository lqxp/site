/*
 * What one sending leaves on the server, on three belts: across, the age of a trace, from now to seven days.
 * Each belt is as long as its trace may live (feed.rs, db.rs and config.rs of the server); at its end, the trace is thrown away.
 */
import { along, C, ease, mix, part, run, write } from './engine.js'
import { LIFE } from './model.js'

const WEEK = LIFE.envelope, BELTS = [LIFE.envelope, LIFE.token, LIFE.deposit]
/** The hour reached. After the week nobody writes any more: the belts run empty. */
const CLOCK = [[0, 5], [.5, 5], [1.25, 58], [1.62, 58], [2.2, 82], [2.62, 82], [3.25, 184], [3.6, 184], [4.35, 362], [7, 362]]
const EVERY = 9
/** When the others arrived on each belt, in hours; ours is at 0. */
const others = BELTS.map((_, n) => Array.from({ length: 40 }, (_, i) => (i - 19) * EVERY + 2.2 * Math.sin(i * 7.3 + n * 2.1)).filter(h => Math.abs(h) > 7))

run((stage, words) => {
  const { g, inside, sign, label, tag } = stage
  const names = [words.envelope, words.token, words.deposit].map((t) => { const el = label('name'); write(el.firstChild, t); return el })
  const ends = [words.week, words.days, words.hours]
  const kept = label('name'); write(kept.firstChild, words.account); kept.style.color = 'var(--sheet-on-ink)'
  let L

  function measure() {
    const { P, small } = stage, pad = small ? 14 : P.w * .05, th = names[0].firstChild.offsetHeight, gap = small ? 7 : P.h * .022
    const w = P.w - 2 * pad, free = P.h - 2 * pad - 3 * (th + (small ? 1 : 6) + gap), unit = free / 6
    let y = P.y + pad
    const belts = BELTS.map((life, n) => { const top = y + th + (small ? 1 : 6), h = unit * (n ? 1.25 : 2.3); y = top + h + gap; return { name: y - gap - h - th - (small ? 1 : 6), top, h, w: w * life / WEEK } })
    L = { x: P.x + pad, w, th, belts, brick: w * EVERY / WEEK * .74, account: { y, h: P.y + P.h - pad - y } }
  }

  function draw(T) {
    const { P, small } = stage, { x, w, th, belts, brick, account } = L, clock = along(CLOCK, T), grow = ease(part(T, 4.55, 5.05))
    belts.forEach((b, n) => {
      const life = BELTS[n], r = Math.min(b.h * .2, small ? 10 : 18), at = age => x + age / WEEK * w - brick
      if (grow < 1) {
        g.fillStyle = C.still.css; g.beginPath(); g.roundRect(x, b.top, b.w, b.h, r); g.fill()
        inside(() => g.roundRect(x, b.top, b.w, b.h, r), () => {
          const inset = Math.max(3, b.h * .07), one = (age, colour) => { if (age > 0 && age < life + EVERY) { g.fillStyle = colour.css; g.beginPath(); g.roundRect(at(age), b.top + inset, brick, b.h - 2 * inset, Math.min(brick * .3, r)); g.fill() } }
          for (const born of others[n]) one(clock - born, C.blue)
          one(clock, C['copper-ink'])
        })
        // The end of the belt, written where it stops.
        const size = n ? Math.min(b.h * .62, (w - b.w) / 4.6) : Math.min(th * .92, 60)
        g.textAlign = n ? 'left' : 'right'
        sign(ends[n], 'text', 720, size, n ? x + b.w + (small ? 10 : 22) : x + w, n ? b.top + b.h / 2 + size * .34 : b.name + th * .76, C['on-surface'])
        g.textAlign = 'center'
      }
      tag(names[n], x, b.name, 1 - part(T, 4.5, 4.6), 1)
    })
    // What has no end: the account. It takes the whole panel once the belts are empty.
    const top = mix(account.y, P.y + (small ? 14 : P.w * .05), grow), h = account.y + account.h - top, r = small ? 14 : 24
    if (grow > 0) { g.fillStyle = C.surface.css; g.fillRect(x - 1, top - 2, w + 2, h) }
    g.fillStyle = C.ink.css; g.beginPath(); g.roundRect(x, top, w, h, r); g.fill()
    tag(kept, x + (small ? 14 : 26), mix(account.y + (account.h - th) / 2, top + (small ? 14 : 26), grow), 1)
    const from = top + th + (small ? 24 : 50), line = (top + h - from - (small ? 6 : 16)) / words.fields.length, size = Math.min(line * .5, w / (small ? 15 : 14.5))
    g.textAlign = 'left'
    words.fields.forEach((t, i) => {
      const k = ease(part(T, 4.95 + i * .07, 5.15 + i * .07))
      if (k > 0) inside(() => g.rect(x, from + i * line, w, line), () => sign(t, 'text', 640, size, x + (small ? 14 : 26), from + (i + .5) * line + size * .34 + (1 - k) * line, C['on-ink']))
    })
    g.textAlign = 'center'
  }
  return { measure, draw, stills: [0, 1.5, 2.4, 3.45, 4.42, 5.6], warm: [0, 1, 2, 3, 4, 4.8, 5.3] }
})
