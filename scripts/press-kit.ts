/**
 * The pictures of the app for the pages, and what the press takes away.
 *
 *   bun scripts/press-kit.ts <folder of screenshots NAME-DEVICE-THEME-LANGUAGE.png>
 *
 * Writes public/shots (light copies for the pages), public/press (full size) and public/press/qxchat-press.zip.
 * Needs `magick` and `zip`. Run it again when the app, the logo or the texts of the press page change.
 */
import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { languages } from '../app/utils/languages'
import { pressFile, pressShots, shots, themes, type Device } from '../app/utils/shots'
import en from '../app/words/en'
import fr from '../app/words/fr'

const from = process.argv[2]
if (!from) throw new Error('Which folder of screenshots?')
const words = { en, fr }
const kit = join(mkdtempSync(join(tmpdir(), 'qxchat-')), 'qxchat-press')
for (const dir of ['public/shots', 'public/press', `${kit}/logo`, ...languages.map(l => `${kit}/${l}`)]) mkdirSync(dir, { recursive: true })

for (const lang of languages) {
  for (const theme of themes) {
    for (const device of Object.keys(shots) as Device[])
      for (const name of shots[device].names) execFileSync('magick', [`${from}/${name}-${device}-${theme}-${lang}.png`, '-resize', device === 'pc' ? '1920x' : '860x', '-define', 'webp:method=6', '-quality', '84', `public/shots/${name}-${device}-${theme}-${lang}.webp`])
    for (const [name, devices] of Object.entries(pressShots)) {
      for (const device of devices) {
        const file = pressFile(name, device, theme, lang)
        execFileSync('magick', [`${from}/${name}-${device}-${theme}-${lang}.png`, '-strip', '-colors', '256', '-define', 'png:compression-level=9', `public${file}`])
        copyFileSync(`public${file}`, join(kit, lang, file.split('/').pop()!))
      }
    }
  }
  const { press, name } = words[lang]
  const plain = [`QxChat, ${name}`, ...press.texts.map(([title, text]) => `${title}\n\n${text}`), press.facts.map(([fact, page]) => `- ${fact}\n  https://getqxchat.com${lang === 'en' ? '' : `/${lang}`}${page}`).join('\n'), `${press.logo[0]} ${press.rules}`, press.shotsNote.split('. ').slice(0, 2).join('. ').replace(/\.?$/, '.'), 'contact@qxch.at']
  writeFileSync(join(kit, `${lang}.txt`), `${plain.join('\n\n')}\n`)
}
for (const file of readdirSync('public/brand')) copyFileSync(join('public/brand', file), join(kit, 'logo', file))
rmSync('public/press/qxchat-press.zip', { force: true })
execFileSync('zip', ['-qrX9', resolve('public/press/qxchat-press.zip'), 'qxchat-press'], { cwd: resolve(kit, '..') })
rmSync(resolve(kit, '..'), { recursive: true })
