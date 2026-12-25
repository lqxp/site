/*
 * The key tree of a group of sixteen devices: under each key, those it is made from; at the bottom, the devices.
 * Léo leaves. Ana's device makes the keys of its own column again and seals them for the others, in six sendings.
 * Measured on the real core (qxp-core, OpenMLS): six sendings of 1,188 bytes for the fourteen others.
 */
import { C, blend, clamp, ease, mix, part, run } from './engine.js'

const LEVELS = 5, LEAVES = 16, ANA = 0, LEO = 10
/** Each key: its level (0 is the group's), its place in the level. */
const NODES = Array.from({ length: LEVELS }, (_, level) => Array.from({ length: 2 ** level }, (_, i) => [level, i])).flat()
const over = (level, i, leaf) => leaf >> (LEVELS - 1 - level) === i
/** What Ana's device seals its new keys for: the largest keys that Léo never had, beside its own. */
export const SENDINGS = NODES.filter(([l, i]) => l && !over(l, i, LEO) && !over(l, i, ANA) && [ANA, LEO].some(leaf => over(l - 1, i >> 1, leaf)))

run((stage, words) => {
  const { g, inside, label, tag } = stage
  const ana = label('name'), leo = label('name'), old = label('name')
  ana.firstChild.textContent = words.names.ana; leo.firstChild.textContent = words.names.leo; old.firstChild.textContent = words.old
  let L

  function measure() {
    const { P, small } = stage
    const pad = small ? 14 : P.w * .05, foot = small ? 34 : clamp(P.h * .07, 40, 64)
    L = { pad, foot, x: P.x + pad, w: P.w - 2 * pad, y: P.y + pad, h: P.h - 2 * pad - foot, gap: small ? 3 : Math.max(5, P.w * .009), th: ana.firstChild.offsetHeight }
    L.low = (P.h - 2 * pad) * (small ? .2 : .19)
  }

  function draw(T) {
    const { P, small, snap } = stage, { x, w, y, h, gap, low, foot, pad } = L
    // What Léo had goes below; the tree makes room.
    const away = ease(part(T, 1.72, 2.25)), high = h - low * ease(part(T, 1.72, 2.1)), unit = high / (LEVELS + 1)
    // Each level one unit high, the devices two.
    const box = (l, i) => { const c = w / 2 ** l, a = snap(x + i * c), t = snap(y + l * unit); return [a, t, snap(x + (i + 1) * c) - gap - a, snap(y + (l === LEVELS - 1 ? LEVELS + 1 : l + 1) * unit) - gap - t] }
    const fill = (b, colour, r = Math.min(b[2], b[3], 44) * .28) => { g.fillStyle = colour.css ?? colour; g.beginPath(); g.roundRect(...b, r); g.fill() }

    // The column of one device: its own key and every key above it. It goes from Ana to Léo.
    const seen = ease(part(T, .5, .68)) * (1 - ease(part(T, 3.75, 3.95))), at = Math.round(mix(ANA, LEO, part(T, .75, 1.32)))
    const all = ease(part(T, 4.7, 5.15))
    for (const [l, i] of NODES) {
      const b = box(l, i), his = over(l, i, LEO), hers = over(l, i, ANA), n = LEVELS - 1 - l
      const lit = T < 1.72 ? over(l, i, at) : false
      let colour = lit ? blend(C.gold, C['gold-ink'], seen) : T < 1.72 ? blend(C.gold, C.still, seen * .75) : C.gold.css
      if (T >= 1.72 && T < 2.4) colour = blend(C.gold, C.still, .75 * (1 - part(T, 2.1, 2.4)))
      if (his && T >= 1.72) {
        // The empty place: it stays in the tree, without a key.
        fill(b, C.still)
      } else fill(b, colour)
      if (hers) {
        // New keys, from the bottom up.
        const k = ease(part(T, 2.62 + n * .13, 2.86 + n * .13))
        if (k > 0) inside(() => g.roundRect(...b, Math.min(b[2], b[3], 44) * .28), () => { g.fillStyle = C.copper.css; g.fillRect(b[0], b[1] + b[3] * (1 - k), b[2], b[3] * k + 1) })
      }
    }
    // Six sendings: each opens for everybody under it.
    SENDINGS.forEach(([l, i], n) => {
      const k = part(T, 3.62 + n * .09, 3.92 + n * .09)
      if (!k) return
      const top = box(l, i), last = box(LEVELS - 1, ((i + 1) << (LEVELS - 1 - l)) - 1), end = last[1] + last[3]
      for (let m = l; m < LEVELS; m++) for (let j = i << (m - l); j < (i + 1) << (m - l); j++) {
        const b = box(m, j), reach = mix(top[1], end, ease(k)), hole = m === l ? 1 - part(T, 4.62, 4.8) : 0
        if (reach > b[1]) inside(() => g.roundRect(...b, Math.min(b[2], b[3], 44) * .28), () => {
          g.fillStyle = blend(C.copper, C['copper-ink'], hole); g.fillRect(b[0], b[1], b[2], reach - b[1])
        })
      }
    })
    // The new key of the group fills what was left empty above; Léo's place stays empty.
    if (all) for (const [l, i] of NODES) if (over(l, i, LEO) && l && l < LEVELS - 1) { const b = box(l, i); inside(() => g.roundRect(...b, Math.min(b[2], b[3], 44) * .28), () => { g.fillStyle = C.still.css; g.fillRect(...b) }) }

    // His five keys, as they were, leave the tree and lie below in a row.
    if (T >= 1.72) {
      const lay = P.y + P.h - pad - low + gap, tall = low - gap - (small ? 26 : 34), five = w / LEVELS
      for (let l = 0; l < LEVELS; l++) {
        const from = box(l, LEO >> (LEVELS - 1 - l)), to = [x + l * five, lay + (small ? 26 : 34), five - gap, tall], k = ease(part(away, (LEVELS - 1 - l) * .1, .6 + (LEVELS - 1 - l) * .1))
        fill(from.map((v, n) => mix(v, to[n], k)), C['gold-ink'])
      }
      tag(old, x, lay - (small ? 2 : 6), part(T, 2.15, 2.3), 1)
    } else show(0)
    const under = y + high + (foot - L.th) / 2 - (small ? 2 : 0), centre = x + (LEO + .5) * w / LEAVES
    tag(ana, x, under, 1, -1)
    tag(leo, centre - leo.firstChild.offsetWidth / 2, under, 1 - part(T, 1.75, 1.95), -1)
  }
  const show = k => tag(old, 0, 0, k)
  return { measure, draw, stills: [0, 1.5, 2.45, 3.45, 4.55, 5.6], warm: [0, .6, 1.2, 2, 3, 4, 5.2] }
})
