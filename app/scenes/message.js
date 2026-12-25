/*
 * One message from Ana to Léo. The object is 4,096 squares, one per byte of the envelope.
 * X = how far it is built: 0 bubble, 1 squares, 2 bytes, 3 encrypted, 4 signed, 5 full, 6 sealed.
 * Léo's side runs X backwards. The sentence is the reader's to change: it stays in this page's memory.
 */
import { along, blend, C, clamp, ease, geo, mix, part, place, run, show, write } from './engine.js'
import { bytes, chacha20, digits, ENVELOPE as N, envelope as figures, fill, hex, LABEL, LIMIT, number, sentenceValues, constants, SIGNATURE, signs, TOKEN } from './model.js'

const PATH = [[0, 0], [.55, 0], [1.2, 2], [1.6, 2], [2.25, 3], [2.55, 3], [3.35, 4], [3.6, 4], [4.2, 5], [4.6, 5], [5.15, 6], [8.62, 6], [9.1, 5], [9.2, 5], [9.55, 4], [9.95, 3], [10.05, 2], [10.45, 0], [11, 0]]
const SIDE = 64, TAG = 16, SEAL = N - TAG
/** Squares shown one by one; of a longer sentence, the last one stands for the rest. */
const MOST = 20

/** Drawn for this page: eleven words of key and nonce that nobody keeps. */
const key = crypto.getRandomValues(new Uint32Array(11))

/** What is drawn of a sentence: its signs, its bytes, before and after the cipher, and where they go. */
function read(text) {
  const plain = bytes(text), n = plain.length, m = Math.min(n, MOST), secret = chacha20(plain, key)
  const glyphs = signs(text), pieces = []
  glyphs.forEach((sign, g) => { const own = bytes(sign); for (let j = 0; j < own.length && pieces.length < m; j++) pieces.push({ g, j, of: own.length, sign }) })
  // Joined letters keep the shape they have in their word.
  const joins = s => /\p{Script=Arabic}/u.test(s ?? '')
  for (const p of pieces) p.drawn = joins(p.sign) ? (joins(glyphs[p.g - 1]) ? '\u200D' : '') + p.sign + (joins(glyphs[p.g + 1]) ? '\u200D' : '') : p.sign
  const rest = n > m ? n - m + 1 : 0
  const E = figures(n), from = E.at
  const zones = [['gold', 0, from], ['blue-ink', from, from + n], ['gold', from + n, E.sign], ['green', E.sign, E.sign + SIGNATURE], ['seal', E.sign + SIGNATURE, E.zero], ['slate', E.zero, SEAL], ['seal', SEAL, N]]
  return { text, glyphs, plain, secret, n, m, pieces, rest, E, zones, signEnd: E.sign + SIGNATURE }
}
let S

run((stage, words, refresh) => {
  const { view, g, label, tag, sign, inside } = stage
  S ??= read(words.sentence)
  const plates = [label('plate'), label('plate')], tags = [label('top'), label('end'), label('on-sheet large'), label('on-sheet large')], change = label('change')
  const shelf = document.createElement('div'), hours = document.createElement('div')
  shelf.className = 'label shelf'; hours.className = 'hours'; shelf.append(hours); view.querySelector('canvas').before(shelf); shelf.style.visibility = 'inherit'
  plates[0].style.background = 'var(--s-green)'; plates[1].style.background = 'var(--s-slate)'
  const field = view.closest('.moment')?.style.getPropertyValue('--n') > 0 ? null : editable(stage, words, refresh)

  /** Envelopes in each hour's row: ours comes after those already there at 14 h. */
  const HOURS = 48, OURS = 26
  let L, wall

  function measure() {
    const { P, W, H, small, snap, down } = stage
    const b = bubble(P, small)
    const cell = down(Math.min(P.w * (small ? .695 : .715), P.h * .74) / SIDE), whole = down(cell * .76)
    // The squares' grid: as large as they can be, never higher than wide.
    let cols = 1, pitch = 0
    for (let c = 1; c <= S.m; c++) { const rows = Math.ceil(S.m / c), p = Math.min(P.w * .93 / c, P.h * .8 / rows, P.w * .42, 140); if (c >= rows && p > pitch + .5) { cols = c; pitch = p } }
    const rows = Math.ceil(S.m / cols), at = S.E.at & 63
    L = { P, b, cell, whole, pitch, cols, rows, cx: P.x + P.w / 2, cy: P.y + P.h / 2, line: P.w / (Math.max(12, S.m) + 1.2), focus: at + S.m / 2,
      x: snap(P.x + (small ? 14 : P.w * .055)), y: snap(P.y + (P.h - cell * SIDE) / 2) }

    // The Poste's rows: one an hour, busier in the evening than at night.
    const gx = small ? 12 : P.x + 12, x = Math.round(gx + (small ? 40 : 60)), end = small ? W - 12 : P.x + P.w - 12
    const s = small ? 15 : Math.round(clamp(P.w / 29, 18, 26)), row = s + Math.max(3, Math.round(s * .17)), most = Math.floor((end - x) / row)
    const counts = Array.from({ length: HOURS }, (_, i) => Math.round(most * clamp(.8 + .16 * Math.sin(((i + 12) % 24 - 13) / 24 * 2 * Math.PI) + .09 * Math.sin(i * 12.9), .5, 1)))
    wall = { x, s, row, rows: counts, top: Math.round(H * (small ? .62 : .66)) - OURS * row, slot: Math.max(2, Math.floor(counts[OURS] * .55)) }
    hours.style.left = `${gx}px`; hours.style.lineHeight = `${row}px`
    hours.textContent = counts.map((_, i) => words.hour.replace('{h}', String((i + 12) % 24).padStart(2, ' '))).join('\n')

    const values = { ...constants(words.lang), ...sentenceValues(S.text, words, words.lang) }
    ;[words.top, words.end, words.label, words.token].forEach((t, i) => write(tags[i].firstChild, fill(t, values)))
    write(change.firstChild, words.change)
    L.th = tags[0].firstChild.offsetHeight
  }

  /** The bubble in the app's own proportions (MessageList.vue, .run): u is one of its pixels. The browser lays the text out; the canvas follows it. */
  function bubble(P, small) {
    const el = field?.textContent === S.text ? field : ghost(), wide = P.w * (small ? .94 : .9), high = P.h * .72
    const lay = (u, width) => { el.style.fontSize = `${16 * u}px`; el.style.lineHeight = `${22 * u}px`; el.style.height = 'auto'; el.style.width = width }
    const probe = 4
    lay(probe, 'max-content')
    const natural = el.offsetWidth / probe, lines = Math.round(el.offsetHeight / (22 * probe))
    let u = Math.min(wide / (natural + 32), P.h * .62 / (40 + 22 * lines), 2.6)
    // A long sentence takes several lines, then smaller letters, then scrolls inside.
    const large = (small ? 36 : 40) / 16, least = (small ? 17 : 19) / 16
    if (u < large * .72) {
      const one = u
      for (u = large; ; u = Math.max(least, u * .92)) {
        lay(u, `${wide - 32 * u}px`)
        if (el.scrollHeight + 40 * u <= high || u === least) break
      }
      if (one >= u) { u = one; lay(u, 'max-content') }
    } else lay(u, 'max-content')
    // Typing had scrolled the text before its size followed.
    el.scrollLeft = 0
    const range = document.createRange(), node = el.firstChild, box = el.getBoundingClientRect(), rects = []
    let at = 0
    for (const s of S.glyphs) {
      range.setStart(node, at); range.setEnd(node, at += s.length)
      const r = range.getClientRects(), q = r[r.length - 1] ?? box
      rects.push([q.left - box.left, q.right - box.left, Math.max(0, Math.round((q.top + q.height / 2 - box.top) / (22 * u) - .5))])
    }
    const tw = Math.max(...rects.map(r => r[1])) - Math.min(...rects.map(r => r[0])), left = Math.min(...rects.map(r => r[0]))
    const count = rects.reduce((n, r) => Math.max(n, r[2]), 0) + 1, w = Math.max(tw, 36 * u) + 32 * u, h = Math.min(high, (40 + 22 * count) * u)
    const shown = h - 40 * u, rtl = getComputedStyle(el).direction === 'rtl'
    for (const r of rects) { r[0] += 16 * u - left; r[1] += 16 * u - left }
    // Whole lines, and those of what the last square stands for.
    const rows = (from) => { const out = []; S.glyphs.forEach((s, i) => { if (i < from || s === '\n') return; const r = rects[i], l = out[r[2]] ??= { text: '', a: 1e9, z: 0, row: r[2] }; l.text += s; l.a = Math.min(l.a, r[0]); l.z = Math.max(l.z, r[1]) }); return out.filter(Boolean).filter(l => l.row * 22 * u < shown) }
    if (field) {
      field.style.fontSize = `${16 * u}px`; field.style.lineHeight = `${22 * u}px`
      field.style.width = `${w - 32 * u}px`; field.style.height = `${shown}px`
      const x = P.x + P.w - w, y = P.y + P.h / 2 - h / 2
      place(field, x + 16 * u, y + 10 * u)
    }
    // Each piece's slice of the bubble: those at the ends of a line or on the first and last lines reach its edge.
    const cuts = S.pieces.map((p, i) => {
      if (S.rest && i === S.m - 1) return [0, w, 0, h]
      const [x0, x1, row] = rects[p.g], cut = (x1 - x0) / p.of, mine = rects.filter(r => r[2] === row)
      return [
        !p.j && mine.every(r => r[0] >= x0 - .5) ? 0 : x0 + p.j * cut, p.j === p.of - 1 && mine.every(r => r[1] <= x1 + .5) ? w : x0 + (p.j + 1) * cut,
        row ? (11 + 22 * row) * u : 0, row === count - 1 ? h : (33 + 22 * row) * u,
      ]
    })
    return { u, w, h, r: 20 * u, rects, cuts, count, rtl, lines: rows(0), others: S.rest ? rows(S.pieces.at(-1).g) : [], shown }
  }
  /** Where Léo's bubble, or a drawing without a field, measures its text. */
  function ghost() {
    let el = view.querySelector('.ghost')
    if (!el) { el = document.createElement('div'); el.className = 'sentence ghost'; el.dir = 'auto'; el.style.visibility = 'hidden'; view.querySelector('.art').append(el) }
    if (el.textContent !== S.text) el.textContent = S.text
    return el
  }

  const gapOf = c => Math.max(1, Math.round(c * .13 * stage.dpr)) / stage.dpr
  const baseline = u => 16.44 * u

  /** The bubble's pieces: slices of it, then a square each, then one line of the envelope. */
  function pieces(X, leo) {
    const { b, P, cx, cy, pitch, cols, rows } = L, { m } = S
    const open = part(X, 0, 1), ink = leo ? C['on-surface'] : C.ink, from = leo ? C.still : C.blue
    const bx = leo ? P.x : P.x + P.w - b.w, by = cy - b.h / 2
    const free = ease(part(open, .12, .34)), apart = ease(part(open, .24, 1)), line = part(X, 3, 3.2)
    // Free of the edge first: the hollow corners close, the straight ones round.
    const off = (leo ? 1 : -1) * free * Math.min(P.w - b.w, P.w * .06) * .5
    const hollow = 12 * b.u * (1 - part(open, 0, .12))
    if (hollow > .5) {
      g.fillStyle = from.css
      for (const up of [1, -1]) {
        const x = leo ? bx : bx + b.w, y = up > 0 ? by : by + b.h, d = leo ? 1 : -1
        g.beginPath(); g.moveTo(x, y + up); g.lineTo(x, y - up * hollow); g.arcTo(x, y, x + d * hollow, y, hollow); g.lineTo(x + d * hollow, y + up); g.fill()
      }
    }
    const written = (lines, x, y, colour) => { for (const l of lines) { g.direction = b.rtl ? 'rtl' : 'ltr'; g.textAlign = b.rtl ? 'right' : 'left'; sign(l.text, 'text', 470, 16 * b.u, x + (b.rtl ? l.z : l.a), y + 11 * b.u + l.row * 22 * b.u + baseline(b.u), colour) } g.textAlign = 'center'; g.direction = 'ltr' }
    const small = pitch - Math.max(4, pitch * .06), still = open < .24
    const R = Math.min(b.r, b.h / 2)
    // While they cross, every shape lies under every sign.
    for (const pass of X < 1 ? [0, 1] : [2]) for (let k0 = 0; k0 < m; k0++) {
      const i = S.rest ? (k0 + m - 1) % m : k0 // the rest of a long sentence lies under the others
      const rest = S.rest && i === m - 1, p = S.pieces[i], [x0, x1, row] = b.rects[p.g], col = i % cols, down = Math.floor(i / cols), [l, r, t0, t1] = b.cuts[i]
      const slice = [bx + off + l, by + t0, r - l, t1 - t0]
      const tile = [cx + (col - cols / 2) * pitch + (pitch - small) / 2, cy + (down - rows / 2) * pitch + (pitch - small) / 2, small, small]
      const wait = col * .16 / cols, k = ease(part(apart, .4 + wait, .88 + wait)), v = ease(part(apart, Math.abs(down - (rows - 1) / 2) * .02, .5))
      let q = [mix(slice[0], tile[0], k), mix(slice[1], tile[1], v), mix(slice[2], tile[2], k), mix(slice[3], tile[3], v)]
      const c = L.line, lw = c - gapOf(c), j = S.E.at + i, y = by + t0
      if (line) { const to = [cx + ((j & 63) - L.focus) * c + gapOf(c) / 2, cy + ((j >> 6) - (S.E.at >> 6)) * c - lw / 2, lw, lw], e = ease(part(line, col * .16 / cols, .8 + col * .16 / cols)); q = q.map((a, n) => mix(a, to[n], e)) }
      const t = Math.min(q[2], q[3]) * .2, held = leo ? 'l' : 'r'
      const corner = (side, edge, outer) => (edge && outer ? mix(side === held ? R * free : R, t, v) : t * part(side === 'l' ? (col ? k : v) : (col < cols - 1 ? k : v), 0, .4))
      const L0 = slice[0] <= bx + off + .5, R0 = slice[0] + slice[2] >= bx + off + b.w - .5, T0 = slice[1] <= by + .5, B0 = slice[1] + slice[3] >= by + b.h - .5
      const flip = part(X, 1 + i * .495 / Math.max(1, m - 1), 1.5 + i * .495 / Math.max(1, m - 1)), code = part(X, 2 + i * .495 / Math.max(1, m - 1), 2.5 + i * .495 / Math.max(1, m - 1))
      const shape = () => g.roundRect(q[0], q[1], Math.max(0, q[2] + (k < .02 && !R0 ? .6 : 0)), Math.max(0, q[3] + (v < .02 && !B0 ? .6 : 0)), line ? t * (1 - line) : [corner('l', L0, T0), corner('r', R0, T0), corner('r', R0, B0), corner('l', L0, B0)])
      if (pass !== 1) { g.fillStyle = (code < 1 ? from : C['blue-ink']).css; g.beginPath(); shape(); g.fill() }
      if (!pass || (still && !flip)) continue

      // The sign, then its byte, then what the cipher makes of it: each pushes the one before out of the square.
      const mx = q[0] + q[2] / 2, my = mix(y + (row ? 11 : 22) * b.u, q[1] + q[3] / 2, v), hexed = q[2] * .5, plus = `+${number(S.rest, words.lang)}`, size = rest ? Math.min(hexed, q[2] * 1.45 / plus.length) : hexed
      const push = ease(flip), then = ease(code)
      const marks = () => {
        if (code > 0 && code < 1) { g.fillStyle = C['blue-ink'].css; g.fillRect(q[0], q[1] + (1 - then) * q[3], q[2], q[3]) }
        if (flip < 1) {
          if (rest) written(b.others, q[0], q[1] - push * q[3], ink)
          else { const big = mix(16 * b.u, small * .66, k), gx = mix(slice[0] - l + (x0 + x1) / 2, mx, k); sign(p.drawn, 'text', 470, big, gx, my - push * q[3] + big * .34, ink) }
        }
        if (flip > 0 && code < 1) sign(rest ? plus : hex(S.plain[i]), 'bytes', 560, size, mx, my + (1 - push - then) * q[3] + size * .36, ink)
        if (code > 0) sign(rest ? plus : hex(S.secret[i]), 'bytes', 560, size, mx, my + (1 - then) * q[3] + size * .36, C['on-ink'])
      }
      if (flip > 0 || code > 0 || rest || p.of > 1) inside(shape, marks); else marks()
    }
    if (still && !(field && X === 0 && !leo)) inside(() => g.rect(bx + off, by, b.w, 11 * b.u + b.shown), () => written(b.lines, bx + off, by, ink))
    // The time leaves by the bottom edge of the bubble.
    const gone = part(open, 0, .2)
    if (gone < 1) inside(() => g.rect(bx + off, by, b.w, b.h), () => {
      g.textAlign = 'right'
      sign(words.time, 'text', 470, 12 * b.u, bx + off + b.w - 16 * b.u, by + b.h - 13.5 * b.u + ease(gone) * 26 * b.u, blend(ink, from, .22)); g.textAlign = 'center'
    })
  }

  /** Squares from..to laid at (x, y), c wide each, as one run a row; `lines` then parts them, on whole pixels of the screen. */
  function runs(from, to, x, y, c, gap) {
    const { snap } = stage
    for (let i = from; i < to;) {
      const end = Math.min(to, (i | 63) + 1), a = snap(x + (i & 63) * c), t = snap(y + (i >> 6) * c)
      g.fillRect(a, t, snap(x + ((end - 1) & 63) * c + c) - gap - a, snap(y + ((i >> 6) + 1) * c) - gap - t)
      i = end
    }
  }
  function lines(x, y, h, c, gap) { for (let i = 1; i < SIDE; i++) g.clearRect(stage.snap(x + i * c) - gap, y - 1, gap, h + 2) }
  /** One square, not yet whole. */
  function square(i, x, y, c, s) { g.fillRect(x + (i & 63) * c + (c - s) / 2, y + (i >> 6) * c + (c - s) / 2, s, s) }

  /** The envelope being written, or read back. */
  function envelope(X, x, y, c) {
    const { E, zones, signEnd } = S
    const gap = gapOf(c), wrote = part(X, 3.17, 3.45), signed = E.sign + Math.round(SIGNATURE * part(X, 3.24, 4)), rest = signEnd + Math.round((N - signEnd) * part(X, 4, 5))
    const done = part(X, 5, 6) * (SIDE + 10), one = E.at + S.m
    if (done <= 0) {
      const front = signed > E.sign ? (signed < signEnd ? signed : rest) : 0
      const whole = front && front < N ? Math.max(E.sign, front - 90) : front
      zones.forEach(([name, a, b], i) => {
        const end = i > 2 ? Math.min(b, whole) : i === 1 && wrote < 1 ? Math.min(b, one) : b
        if (end <= a || (i === 1 && X < 3.24) || (wrote < 1 && (i === 0 || i === 2))) return
        g.fillStyle = C[name].css
        runs(a, end, x, y, c, gap)
      })
      lines(x, y, SIDE * c, c, gap)
      // What surrounds the text spreads from it; the rest is written in order. The newest are still small.
      const row = E.at >> 6, reach = 58 + (E.sign >> 6) * 2 - 6
      zones.forEach(([name, a, b], i) => {
        g.fillStyle = C[name].css
        if (i > 2) { for (let j = Math.max(a, whole); j < Math.min(b, front); j++) square(j, x, y, c, (c - gap) * (front - j) / 90) }
        else if (wrote < 1) for (let j = i === 1 ? one : a; j < b; j++) {
          const far = Math.max(0, Math.abs((j & 63) + .5 - L.focus) - S.m / 2 + Math.abs((j >> 6) - row) * 2), k = part(wrote * reach, far, far + 4)
          if (k) square(j, x, y, c, (c - gap) * k)
        }
      })
      return
    }
    // The seal comes down the rows: the squares take one colour and close up.
    const solid = clamp(Math.floor(done - 10), 0, SIDE), under = clamp(Math.ceil(done), 0, SIDE)
    for (const [name, a, b] of zones) if (b > under * SIDE) { g.fillStyle = C[name].css; runs(Math.max(a, under * SIDE), b, x, y, c, gap) }
    lines(x, y + under * c, (SIDE - under) * c, c, gap)
    g.fillStyle = C.ink.css
    for (let r = solid; r < under; r++) { const s = c - gap * (1 - ease(part(done, r, r + 10))); for (let i = r * SIDE; i < (r + 1) * SIDE; i++) square(i, x, y, c, s) }
    if (solid) g.fillRect(x, y, SIDE * c, solid * c + .3)
  }

  /** The Poste's rows, on its sheet; what comes after ours slides in from the right. */
  function shelves(T, up) {
    const { x, s, row, rows, slot } = wall, { W, H } = stage
    const head = part(T, 7.05, 8.15) * (HOURS - OURS) * .8
    g.fillStyle = C.ink.css
    for (let i = 0; i < HOURS; i++) {
      const y = up + i * row
      if (y < -s || y > H) continue
      for (let j = 0; j < rows[i]; j++) {
        let dx = 0
        if (i > OURS || (i === OURS && j >= slot)) {
          if (i === OURS && j === slot) { if (T >= 7.1) g.fillRect(x + j * row, y, s, s); continue }
          const k = part(head, i - OURS + j / rows[i] * .8 - .1, i - OURS + j / rows[i] * .8 + .7)
          if (!k) break
          dx = (1 - ease(k)) * (W - x)
        }
        g.fillRect(x + j * row + dx, y, s, s)
      }
    }
  }

  function extra(count, x, y, c, k, side) {
    // Rows of 64 that come from the side one after the other.
    for (let r = 0; r * SIDE < count; r++) {
      const e = 1 - ease(part(k, r * .07, r * .07 + .6))
      for (let i = r * SIDE; i < Math.min(count, (r + 1) * SIDE); i++) g.fillRect(x + (i & 63) * c + side * e * stage.W, y + r * c, c - gapOf(c), c - gapOf(c))
    }
  }

  function draw(T) {
    const X = along(PATH, T), leo = T > 7, { H, P, small } = stage
    const { cell, whole, cx, cy } = L, { E } = S

    if (field) { const on = X === 0 && !leo; show(field, on); if (!on && field === document.activeElement) field.blur() }
    tag(change, P.x + P.w - L.b.w + 16 * L.b.u, cy + L.b.h / 2 + (small ? 14 : 22), leo || !field ? 0 : 1 - part(T, .3, .5), -1)

    // Labels first: they lie beside the squares and follow the last one written.
    const side = SIDE * cell, right = L.x + side, wide = P.x + P.w - right, gap = gapOf(cell)
    const shut = ease(part(X, 5, 5.3)), rowsOf = (a, b) => [Math.ceil(a / SIDE) * cell, Math.floor(b / SIDE) * cell]
    const signTo = E.sign + SIGNATURE * part(X, 3.24, 4), zeroTo = E.zero + (SEAL - E.zero) * part(X, 4, 5)
    const th = L.th, settled = X > 3.6 && X < 5.3
    ;[[E.sign, signTo, words.signature], [E.zero, zeroTo, words.zeros]].forEach(([a, b, name], i) => {
      const [y0, y1] = rowsOf(a, b), el = plates[i], on = settled && y1 - y0 > 1
      show(el, on)
      if (!on) return
      place(el, right - gap, L.y + y0, wide * (1 - shut) + gap, y1 - y0 - gap)
      write(el.firstChild, `**${digits(Math.round(b - a), words.lang)}** ${name}`)
      const flat = y1 - y0 < th * 2.9; el.classList.toggle('flat', flat)
      el.firstChild.style.transform = `translateX(${-wide * shut}px)`; show(el.firstChild, y1 - y0 > th)
    })
    tag(tags[0], L.x, L.y - th - (small ? 5 : 10), part(X, 3.72, 3.86) * (1 - part(X, 5, 5.1)), 1)
    tag(tags[1], L.x, L.y + side + (small ? 5 : 10), part(X, 4.9, 5) * (1 - part(X, 5, 5.1)), -1)

    const land = part(T, 6.72, 7.1), rise = stage.edge(T, 7), slip = Math.max(0, T - 7.1) * wall.row * (small ? 12 : 10), up = wall.top + rise - slip
    const open = clamp(Math.min(H, stage.edge(T, 8)) - rise, 0, H)
    show(hours, open > 0)
    if (open) {
      shelf.style.height = `${open}px`; shelf.style.transform = `translateY(${rise}px)`
      hours.style.transform = `translateY(${wall.top - slip}px)`
      hours.style.height = `${(OURS + 1 + Math.floor(part(T, 7.05, 8.15) * (HOURS - OURS) * .8 + .3)) * wall.row}px`
    }
    if (X < 3.24) { if (X > 3) inside(() => g.roundRect(P.x, P.y, P.w, P.h, P.r), () => pieces(X, leo)); else pieces(X, leo) }
    const names = k => { tag(tags[2], cx - 32 * whole + LABEL * whole + 12, cy - 33 * whole - tags[2].h + 2, k, 1); tag(tags[3], cx - 32 * whole, cy + 32 * whole + whole * 7 + (small ? 4 : 10), k, -1) }
    tags[2].h ??= tags[2].firstChild.offsetHeight
    if (X <= 3.1 || X < 5.999) names(0)
    if (X > 3.1) {
      // One long look back, from the first squares to four thousand; the text stays the fixed point.
      const near = L.line, k = ease(part(X, 3.2, 3.66)), c = X >= 3.66 ? cell : geo(near, cell, k)
      const move = near === cell ? 1 : (c - near) / (cell - near)
      const x = mix(cx - L.focus * near, L.x, move), y = mix(cy - ((E.at >> 6) + .5) * near, L.y, move)
      if (X < 5.999) { inside(() => g.roundRect(P.x, P.y, P.w, P.h, P.r), () => envelope(X, x, y, c)); return }

      const centre = leo ? 1 - ease(part(T, 8.42, 8.62)) : ease(part(T, 5.15, 5.5)), size = mix(cell, whole, centre), s = size * SIDE
      const bx = mix(L.x, cx - 32 * whole, centre), by = mix(L.y, cy - 32 * whole, centre)
      const token = part(T, 5.68, 6.08), spent = part(T, 6.55, 6.8), pass = wall.row - wall.s
      // Over the shelves, a block keeps the distance the others keep between them.
      const block = (x, y, now) => { if (rise < H) g.clearRect(x - pass, y - pass, now + 2 * pass, now + 2 * pass); g.fillStyle = C.ink.css; g.fillRect(x, y, now, now) }
      if (T < 7.3) {
        const e = ease(land), sx = wall.x + wall.slot * wall.row, sy = wall.top + OURS * wall.row + rise - slip
        const now = geo(s, wall.s, e), m = (now - s) / (wall.s - s)
        poste(T, up, rise)
        names(part(T, 5.98, 6.1) * (1 - part(T, 6.5, 6.58)))
        if (T >= 7.1) return
        block(mix(bx, sx, m), mix(by, sy, m), now)
        if (token > 0 && land < 1) {
          g.fillStyle = C['gold-ink'].css; extra(TOKEN, bx, by + s + whole, whole, token * (1 - spent), 1)
          g.fillStyle = C['teal-ink'].css; if (spent < 1) extra(LABEL, bx, mix(by - 2 * whole, by, ease(part(T, 6.55, 6.7))), whole, token, 1)
          if (spent > .6 || land > 0) { g.fillStyle = C.ink.css; g.fillRect(mix(bx, sx, m), mix(by, sy, m), now, now) }
        }
        return
      }
      // Three come out of the shelves; one is Léo's.
      const e = ease(part(T, 7.5, 7.92)), sy = wall.top + OURS * wall.row - slip, keep = ease(part(T, 8.12, 8.42))
      const s3 = P.w * (small ? .26 : .25), gap3 = P.w * .055, mine = part(T, 7.95, 8.1)
      names(0)
      poste(T, up, rise)
      if (T <= 7.5) return
      const three = () => {
        for (const [n, dr, dc] of [[-1, 1, -3], [1, 2, 4], [0, 0, 0]]) {
          const fx = wall.x + clamp(wall.slot + dc, 0, wall.rows[OURS + dr] - 1) * wall.row, fy = sy + dr * wall.row
          let now = geo(wall.s, s3, e)
          const m = (now - wall.s) / (s3 - wall.s)
          let px = mix(fx, cx + n * (s3 + gap3) - s3 / 2, m), py = mix(fy, cy - s3 / 2, m)
          if (!n) { px = mix(px, bx, keep); py = mix(py, by, keep); now = mix(now, s, keep) } else py += keep * (H - py + s3 * .2)
          block(px, py, now)
          const strip = now / SIDE, lift = part(e, .6, 1) * (1 - part(T, 8.36, 8.46))
          g.fillStyle = n ? blend(C.ink, C.surface, .45) : blend(C.ink, C['teal-ink'], mine)
          if (lift > 0) for (let i = 0; i < LABEL; i++) g.fillRect(px + i * strip, py - (n ? 1 : 1 + mine * .8) * strip * 2.4 * lift, strip - gapOf(strip) * .6, strip * (n ? 1.3 : 1.3 + mine * .8))
        }
      }
      // The two others leave by the bottom of the panel.
      if (T > 8.1) inside(() => g.rect(P.x, P.y, P.w, P.h), three); else three()
    }
  }

  /** The Poste's sheet and what lies on it, under the sheet that follows. */
  function poste(T, up, rise) {
    const cover = stage.edge(T, 8), { small, W, H, over } = stage, flush = small || stage.alone, x = flush ? 0 : -over * 2, w = W + (flush ? 0 : over * 2)
    if (rise >= H || cover <= 0) return
    const corner = Math.min(over, rise * .7)
    inside(() => g.roundRect(x, rise, w, cover < H ? cover + over - rise : H + 99, [corner, corner, 0, 0]), () => shelves(T, up))
    if (cover < H) { // Léo's sheet, drawn by the page, covers the shelves.
      g.globalCompositeOperation = 'destination-out'
      g.beginPath(); g.roundRect(x, cover, w, H, Math.min(over, cover * .7)); g.fill(); g.globalCompositeOperation = 'source-over'
    }
  }

  return { measure, draw, stills: [0, 1.4, 2.4, 3.48, 4.4, 5.54, 6.3, 7.35, 8.1, 9.15, 10.6], warm: [0, 1, 3.05, 3.3, 4.9, 6.3, 6.9, 7.6, 9] }
})

/** The sentence, open to the reader. It goes nowhere: no address, no storage, no request. */
function editable({ view }, words, refresh) {
  const el = document.createElement('div')
  el.className = 'sentence'; el.textContent = words.sentence; el.dataset.default = words.sentence
  el.contentEditable = 'plaintext-only'
  if (el.contentEditable !== 'plaintext-only') el.contentEditable = 'true'
  Object.assign(el, { dir: 'auto', spellcheck: false, autocapitalize: 'sentences', enterKeyHint: 'done', role: 'textbox', ariaLabel: words.field, ariaMultiLine: 'true' })
  for (const name of ['autocorrect', 'data-gramm', 'data-lt-active']) el.setAttribute(name, name === 'autocorrect' ? 'off' : 'false')

  const says = [...document.querySelectorAll('.scene [data-text]')]
  function follow() {
    let text = el.textContent
    // The app takes 1,024 bytes; what is over does not go in.
    if (bytes(text).length > LIMIT) {
      let size = 0
      text = signs(text).filter(s => (size += bytes(s).length) <= LIMIT).join('')
      el.textContent = text
      getSelection().selectAllChildren(el); getSelection().collapseToEnd()
    } else if (el.childNodes.length > 1 || el.firstElementChild) { el.textContent = text; getSelection().selectAllChildren(el); getSelection().collapseToEnd() }
    S = read(text.trim() ? text : words.sentence)
    const values = { ...constants(words.lang), ...sentenceValues(S.text, words, words.lang) }
    for (const say of says) say.textContent = fill(say.dataset.text, values)
    refresh()
  }
  el.addEventListener('input', e => e.isComposing || follow())
  el.addEventListener('compositionend', follow)
  el.addEventListener('keydown', (e) => { if (e.key === 'Escape' || (e.key === 'Enter' && !e.shiftKey && !e.isComposing)) { e.preventDefault(); el.blur() } })
  // The sentence that was there gives way to the first letter typed.
  const all = () => el.textContent === words.sentence && getSelection().selectAllChildren(el)
  el.addEventListener('focus', () => { all(); setTimeout(all) })
  el.addEventListener('drop', e => e.preventDefault())
  el.addEventListener('paste', (e) => { e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain')) })
  el.addEventListener('blur', () => { el.scrollTop = 0; if (!el.textContent.trim()) { el.textContent = words.sentence; follow() } })
  view.append(el)
  return el
}
