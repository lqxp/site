// The figures of the scenes: bun scripts/check-scenes.ts
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { bytes, chacha20, envelope, fill, KEYS, sentenceValues } from '../app/scenes/model.js'
import en from '../app/words/scenes/en'
import fr from '../app/words/scenes/fr'

// Zeros measured by the real core for these lengths.
for (const [n, zeros] of [[1, 1421], [12, 1410], [63, 1359], [64, 1358], [125, 1297], [126, 1295], [127, 1294], [128, 1292], [500, 920], [1024, 396]] as const) assert.equal(envelope(n).zeros, zeros)

// RFC 8439, 2.4.2.
const key = new Uint32Array(new Uint8Array([...Array(32).keys(), 0, 0, 0, 0, 0, 0, 0, 0x4A, 0, 0, 0, 0]).buffer)
const text = 'Ladies and Gentlemen of the class of \'99: If I could offer you only one tip for the future, sunscreen would be it.'
const out = chacha20(bytes(text), key)
assert.equal(Buffer.from(out).toString('hex').slice(0, 32), '6e2e359a2568f98041ba0728dd0d6981')
assert.equal(Buffer.from(out).toString('hex').slice(-16), '8eedf2785e42874d'.slice(-16))

// The eight words: places in the EFF's long list, as qxp-core/src/identity.rs reads them.
const places = (key: string) => { let n = BigInt('0x' + createHash('sha256').update('qxp/safety-number/v1').update(Buffer.from(key, 'hex')).digest('hex').slice(0, 32)); return Array.from({ length: 4 }, () => { const at = Number(n % 7776n); n /= 7776n; return at }) }
assert.deepEqual(Object.values(KEYS).map(k => places(k.key)), [[7022, 5489, 5879, 5672], [723, 5039, 4395, 6828], [7707, 648, 913, 3448]])

const count = (s: string) => sentenceValues(s, fr, 'fr').count
assert.equal(count('On se voit ?'), 'Douze signes, douze octets')
assert.equal(count('é'), 'Un signe, deux octets')
assert.equal(count('👨‍👩‍👧'), 'Un signe, 18 octets')
assert.equal(fill('{de:a} {de:b} {ghost}', { a: 'Ana', b: 'Marie' }), 'd’Ana de Marie {ghost}')
for (const words of [en, fr]) assert(bytes(words.sentence).length <= 1024)
console.log('scenes: figures right')
