import * as model from '~/scenes/model.js'
import en, { type SceneWords } from '~/words/scenes/en'
import fr from '~/words/scenes/fr'

/** The words of the scenes: one plain file per language. */
export const sceneWords: Record<Language, SceneWords> = { en, fr }

type Colour = 'copper' | 'teal' | 'olive' | 'blue' | 'green' | 'gold' | 'slate' | 'red'
/** Each moment's sheet: its colour, its tone, and whether the white panel lies on it. A new colour is a new sheet. */
export const scenes = {
  message: [['copper'], ['copper', 'soft'], ['copper', 'strong'], ['copper'], ['copper', 'soft'], ['copper', 'strong'], ['olive', '', 'bare'], ['blue', '', 'bare'], ['teal'], ['teal', 'soft'], ['teal', 'strong']],
  verify: [['copper'], ['copper', 'soft'], ['teal'], ['teal', 'strong'], ['red'], ['red', 'strong'], ['olive']],
  call: [['copper'], ['copper', 'soft'], ['copper', 'strong'], ['copper'], ['blue'], ['blue', 'strong'], ['teal']],
  keys: [['copper'], ['teal'], ['teal', 'soft'], ['olive'], ['red'], ['gold'], ['olive']],
  stored: [['copper'], ['slate'], ['gold'], ['teal'], ['teal', 'soft'], ['olive']],
  group: [['gold'], ['gold', 'soft'], ['slate'], ['copper'], ['copper', 'soft'], ['copper', 'strong']],
} as const satisfies Record<string, readonly (readonly [Colour, ('' | 'soft' | 'strong')?, 'bare'?])[]>
export type SceneName = keyof typeof scenes

/** Every text of a scene for its page, with its figures filled in. */
export function readScene(name: SceneName, lang: Language) {
  const words = sceneWords[lang]
  const values = { ...model.constants(lang), ...model.sentenceValues(words.sentence, words, lang), ...Object.fromEntries(Object.entries(model.KEYS).flatMap(([who, k]) => [[`${who}Words`, k.words.join(', ')], [`${who}First`, k.words[0]!]])) }
  // The hyphen of a name such as ML-KEM never ends a line.
  const own = (text: string) => (lang === 'fr' ? model.spaced(text) : text).replace(/(?<=[A-Z])-(?=[A-Z\d])/g, '\u2060-\u2060')
  const { moments, ...labels } = words[name]
  return {
    skip: words.skip,
    moments: moments.map((texts, n) => {
      const [colour, tone = '', bare] = scenes[name][n]! as readonly [Colour, string?, string?]
      // The template stays on the page only where the reader can change the sentence.
      return { colour, tone, bare: !!bare, texts: texts.map(own).map(t => ({ text: model.fill(t, values), template: name === 'message' && t.includes('{') ? t : undefined })) }
    }),
    // What the script needs: the labels of the drawing and, for the message, the words its figures are said with.
    data: { lang, ...Object.fromEntries(Object.entries(labels).map(([k, v]) => [k, typeof v === 'string' ? own(name === 'message' ? v : model.fill(v, values)) : v])), names: words.names, time: words.time, ...(name === 'message' && { sentence: words.sentence, numbers: words.numbers, signs: words.signs, bytes: words.bytes, wide: own(words.wide) }) },
  }
}
