// The two texts of the press page hold the number of words their title says: bun scripts/check-press.ts
import assert from 'node:assert/strict'
import en from '../app/words/en'
import fr from '../app/words/fr'

for (const { press } of [en, fr]) {
  for (const [title, text] of press.texts.slice(1)) {
    const said = Number(/\d+/.exec(title!)![0])
    const words = text!.split(/\s+/).filter(word => /[\p{L}\d]/u.test(word)).length
    console.log(title, words)
    assert.equal(words, said)
  }
}
