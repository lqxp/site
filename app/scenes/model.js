/**
 * The figures of the scenes, computed from the sentence. Used at build for the
 * texts of the pages, and in the browser when the reader changes the sentence.
 * Every size was measured by running the real core (qxp-core), or is one of its constants.
 */

/** One envelope: qxp-core/src/envelope.rs, qxp-wire/src/body.rs. */
export const ENVELOPE = 4096, SIGNATURE = 2420, SEALS = 32, TOKEN = 354, LABEL = 32, LIMIT = 1024

/** How long the server keeps the traces of one sending, in hours (feed.rs, db.rs, config.rs). */
export const LIFE = { envelope: 168, token: 72, deposit: 49 }

/** X-Wing's public key: X25519 and ML-KEM-768 (qxp-core/src/noise.rs, household/pairing.rs). */
export const DH = 32, KEM = 1184

/** One slice of voice, in bytes: Opus at 24 kbit/s, filled to its slot, then sealed by SFrame (25 more, 27 as the call goes on). */
export const PACKET = { voice: 60, slot: 128, whole: 153 }

/** Signs as people count them: an accent or an emoji is one. */
const segmenter = new Intl.Segmenter()
export const signs = text => [...segmenter.segment(text)].map(s => s.segment)
export const bytes = text => [...new TextEncoder().encode(text)]
export const hex = byte => byte.toString(16).toUpperCase().padStart(2, '0')

/**
 * From this many bytes of text on: how many come before the text in the envelope, and how many surround it in all.
 * Measured on every length from 1 to 1,024: the length fields grow with the text.
 */
const MEASURED = [[0, 104, 222], [126, 105, 223], [128, 106, 224]]

/** Where the bytes of a sentence of `n` bytes go. */
export function envelope(n) {
  const [, before, around] = MEASURED.findLast(([from]) => n >= from)
  const sign = n + around, zero = sign + SIGNATURE + SEALS / 2
  // In order: what comes before the text, the text, the rest around it, the signature, a seal, the zeros, a seal.
  return { n, at: before, around, sign, zero, zeros: ENVELOPE - SEALS / 2 - zero }
}

/** `{name}` in a text becomes its value; `{de:name}` becomes "de Marie" or "d’Ana". */
export function fill(text, values) {
  return text.replace(/\{(de:)?(\w+)\}/g, (whole, de, key) => {
    if (!(key in values)) return whole
    const value = String(values[key])
    return !de ? value : (/^[aeiouyh]/i.test(value.normalize('NFD')) ? 'd’' : 'de ') + value
  })
}

/** French keeps a space from breaking before ; : ? ! and inside « ». */
export const spaced = text => text.replace(/ (?=[;:?!»])|(?<=«) /g, '\u00A0')
const formats = {}
export const digits = (n, lang) => (formats[lang] ??= new Intl.NumberFormat(lang)).format(n)
export const number = (n, lang) => digits(n, lang).replace('\u202F', '\u00A0')

/** What the texts of the message can say of its sentence. `words` is app/words/scenes/<language>.ts. */
export function sentenceValues(text, words, lang) {
  const all = signs(text), b = bytes(text), e = envelope(b.length)
  const say = (n, [one, more]) => (n < 2 ? one : more).replace('{n}', words.numbers[n] ?? number(n, lang))
  const first = all.find(s => s.trim()) ?? all[0]
  const line = `${say(all.length, words.signs)}, ${say(b.length, words.bytes)}`
  return {
    ...words.names, sentence: text, count: line[0].toUpperCase() + line.slice(1), first, firstBytes: bytes(first).map(hex).join(' '),
    wide: b.length > all.length ? ` ${words.wide}` : '',
    text: number(e.n, lang), around: number(e.around, lang), zeros: number(e.zeros, lang), hex: b.slice(0, 24).map(hex).join(' ') + (b.length > 24 ? '…' : ''),
  }
}

/** Figures that never change, for the texts of any scene. */
export const constants = lang => Object.fromEntries(Object.entries({ envelope: ENVELOPE, signature: SIGNATURE, seals: SEALS, token: TOKEN, label: LABEL, limit: LIMIT, week: LIFE.envelope / 24, days: LIFE.token / 24, hours: LIFE.deposit, dh: DH, kem: KEM, rows: KEM / DH, voice: PACKET.voice, slot: PACKET.slot, fill: PACKET.slot - PACKET.voice, lock: PACKET.whole - PACKET.slot }).map(([k, n]) => [k, number(n, lang)]))

/** ChaCha20 (RFC 8439), the cipher of our MLS suite. `key`: 8 words of key, then 3 of nonce. */
export function chacha20(input, key) {
  const start = [0x61707865, 0x3320646E, 0x79622D32, 0x6B206574, ...key.subarray(0, 8), 1, ...key.subarray(8)]
  const rot = (v, n) => (v << n) | (v >>> (32 - n))
  return input.flatMap((_, at) => {
    if (at % 64) return []
    const x = [...start]; x[12] += at / 64
    const from = [...x]
    const quarter = (a, b, c, d) => {
      x[a] = x[a] + x[b] | 0; x[d] = rot(x[d] ^ x[a], 16); x[c] = x[c] + x[d] | 0; x[b] = rot(x[b] ^ x[c], 12)
      x[a] = x[a] + x[b] | 0; x[d] = rot(x[d] ^ x[a], 8); x[c] = x[c] + x[d] | 0; x[b] = rot(x[b] ^ x[c], 7)
    }
    for (let i = 0; i < 10; i++) {
      quarter(0, 4, 8, 12); quarter(1, 5, 9, 13); quarter(2, 6, 10, 14); quarter(3, 7, 11, 15)
      quarter(0, 5, 10, 15); quarter(1, 6, 11, 12); quarter(2, 7, 8, 13); quarter(3, 4, 9, 14)
    }
    const stream = new Uint8Array(Uint32Array.from(x, (v, i) => v + from[i]).buffer)
    return input.slice(at, at + 64).map((b, i) => b ^ stream[i])
  })
}

/** Three contact keys made for the drawing, and the four words of each (qxp-core/src/identity.rs, key_words). */
export const KEYS = {
  ana: { key: 'F7D20CF5BF3445C9FD100FAA4F6001A56F15F71BCFBF5351308D5967D5EDED01', words: ['uncolored', 'robe', 'showbiz', 'scheme'] },
  leo: { key: '5C031C0CF7F799AED908BEE0EEECA527064272F94025368388AB617FA1DE6B33', words: ['bucktooth', 'rabid', 'oversold', 'trapdoor'] },
  between: { key: 'D55DB50C46799BDF879A7F517EC449E636BB15053197A15C4ABAA7DED468AAF8', words: ['wreath', 'bounding', 'catnap', 'jailer'] },
}
