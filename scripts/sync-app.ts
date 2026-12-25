/**
 * Brings the app's own components, tokens and signs into app/qx/, so the site
 * shows the real interface and follows it. Never edit app/qx by hand.
 *
 *   bun scripts/sync-app.ts <path to client/src>
 *
 * Follows the imports from ROOTS. A file in STUBS is replaced: it needs the
 * core, or only works in the running app. The pages are drawn once, at build.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, normalize, relative, resolve } from 'node:path'
import { languages } from '../app/utils/languages'

const from = process.argv[2] ?? '../pages-web/client/src'
const to = 'app/qx'

const ROOTS = [
  'styles/layers.css', 'styles/tokens.css', 'styles/shapes.css', 'styles/sheets.css', 'ui/m3/m3.css', 'ui/motion/motion.css',
  'shell/AppFrame.vue', 'features/chat/ConversationList.vue', 'features/chat/ConversationHeader.vue',
  'features/chat/MessageList.vue', 'features/chat/ComposerBar.vue', 'features/calls/CallTile.vue', 'ui/chatTint.ts',
]

const none = '<template><i hidden></i></template>\n'
const { tokenSource: { motion, components, window, identity } } = await import(resolve(from, 'design/tokens.ts'))
const STUBS: Record<string, string> = {
  'composables/useI18n.ts': `import { computed } from "vue";
import { useRoute } from "#imports";
import { numberFormat, pluralRules } from "../utils/intl";
import words from "../i18n.json";

type Node = string | { [key: string]: Node };
const dicts: Record<string, Node> = words;

function say(locale: string, key: string, params: Record<string, string> = {}): string {
  let node: Node | undefined = dicts[locale];
  for (const part of key.split(".")) node = typeof node === "object" ? node[part] : undefined;
  if (typeof node === "object") node = node[pluralRules(locale).select(Number(params["count"]))] ?? node["other"];
  let text = typeof node === "string" ? node : key;
  for (const [k, v] of Object.entries(params)) text = text.replaceAll(\`{\${k}}\`, k === "count" ? numberFormat(locale).format(Number(v)) : v);
  return text;
}

/** The app's words, in the language of the page. */
export function useI18n() {
  const route = useRoute();
  const locale = computed(() => (typeof route.params["lang"] === "string" && route.params["lang"]) || "en");
  return { locale, t: (key: string, params?: Record<string, string>) => say(locale.value, key, params) };
}
`,
  'design/tokens.ts': `export interface Spring { damping: number; stiffness: number }
export type MotionScheme = "expressive" | "standard";
export type Springs = Record<string, Record<string, Spring>>;
export const tokenSource = ${JSON.stringify({ motion, components: { progress: components.progress, sheet: components.sheet }, window, identity: { settleTolerance: identity.settleTolerance } })} as const;
`,
  'qxp2/protocol.ts': `export type ExpiryTimer = "off" | "min1" | "min5" | "hour1" | "hour8" | "day1" | "week1" | "week4";
export type StatusKind = "online" | "away" | "doNotDisturb" | "invisible";
export type ConversationId = string;
export type MemberRef = string;
export interface ChatFlags { pinned?: boolean; archived?: boolean; markedUnread?: boolean; nickname?: string }
export interface ConversationFlags { conversation: string; flags: ChatFlags }
export const SEARCH_PAGE = 30;
export const SEARCH_MAX_OFFSET = 10_000;
`,
  'qxp2/store/shown.ts': 'export const shownChat = (): string | null => null;\n',
  'emoji/text.ts': `export const emojiOnly = (_text: string): string[] | null => null;
export const wrapEmoji = (html: string): string => html;
export const wrapEmojiInMarkup = wrapEmoji;
`,
  'features/emoji/shortcode.ts': `export const shortcodeAt = (_text: string, _caret: number): { start: number; query: string } | null => null;
export const insertShortcode = (text: string, ..._rest: unknown[]) => ({ text, caret: text.length });
`,
  'features/markdown/MarkdownView.ts': `import { defineComponent, h } from "vue";
export default defineComponent({ props: { text: String, isKnownMention: Function }, render() { return h("p", this.text); } });
`,
  'ui/Emoji.vue': '<script setup lang="ts">\ndefineProps<{ emoji: string }>();\n</script>\n\n<template><span class="emoji">{{ emoji }}</span></template>\n',
  // Drawn once, never moved: only the content is left of it.
  'ui/motion/MotionTransition.vue': '<script setup lang="ts">\ndefineProps<{ kind: string; appear?: boolean }>();\n</script>\n\n<template><slot /></template>\n',
  'ui/BadgeMark.vue': none,
  'ui/BadgeIcon.vue': none,
  'features/chat/EmojiPicker.vue': none,
  'features/chat/ActionMenu.vue': '<script setup lang="ts">\ndefineEmits<{ react: [emoji: string] }>();\n</script>\n\n' + none,
  'features/chat/ComposerTray.vue': none,
  'features/emoji/ShortcodeSuggest.vue': '<script setup lang="ts">\ndefineExpose({ onKey: (_event: KeyboardEvent) => false, activeId: undefined as string | undefined, listId: "", options: [] as string[] });\n</script>\n\n' + none,
  'features/media/ImageViewer.vue': none,
}

const files = new Map<string, string>()
const read = (file: string) => STUBS[file] ?? readFileSync(join(from, file), 'utf8')

function find(spec: string, by: string): string | undefined {
  const path = spec.startsWith('@/') ? spec.slice(2) : spec.startsWith('.') ? normalize(join(dirname(by), spec)) : ''
  return path ? ['', '.ts', '.vue', '/index.ts'].map(end => path + end).find(f => f in STUBS || (existsSync(join(from, f)) && statSync(join(from, f)).isFile())) : undefined
}

const queue = [...ROOTS]
while (queue.length) {
  const file = queue.pop()!
  if (files.has(file))
    continue
  let text = read(file)
  if (!(file in STUBS)) {
    text = text.replace(/((?:from|import)\s*\(?\s*)"(@\/[^"]+|\.[^"]+)"/g, (whole, head: string, spec: string) => {
      const target = find(spec, file)
      if (!target)
        throw new Error(`${file}: ${spec} not found`)
      queue.push(target)
      return `${head}"~/qx/${target.replace(/\.ts$/, '')}"`
    })
  }
  files.set(file, text)
}

// The fonts are the site's own copies.
files.set('styles/tokens.css', files.get('styles/tokens.css')!.replace(/\.\.\/\.\.\/node_modules\/@fontsource-variable\/sn-pro\/files\/sn-pro-(\S+?)-wght-normal\.woff2/g, '/fonts/sn-pro-$1.woff2'))

// `.lit`: a part of the page that keeps the light theme's colours whatever the theme.
for (const [file, text] of files) {
  if (/\.(css|vue)$/.test(file))
    files.set(file, text.replaceAll(':root[data-theme="light"]', ':is(:root[data-theme="light"], .lit)'))
}

// The seal of a verified friend is shown very large here: the app's own shape, with more points.
const shapes = readFileSync(join(from, 'design/shapes.ts'), 'utf8').replace(/SHAPE_POINTS = \d+/, 'SHAPE_POINTS = 270')
const once = join(mkdtempSync(join(tmpdir(), 'qx-')), 'shapes.ts')
writeFileSync(once, shapes)
const { shapePolygon } = await import(once)
rmSync(dirname(once), { recursive: true })
// `.deep`: a part of the page that keeps the dark theme's colours, for the light theme's rhythm.
const tokens = files.get('styles/tokens.css')!
const [night, day] = [/\n:root \{([\s\S]*?)\n\}/, /\.lit\) \{([\s\S]*?)\n\}/].map(block => new Map([...block.exec(tokens)![1]!.matchAll(/([\w-]+):\s*([^;]+);/g)].map(m => [m[1]!, m[2]!])))
const deep = [...day!.keys()].filter(name => night!.has(name)).map(name => `${name}: ${night!.get(name)};`).join(' ')
files.set('styles/site.css', `:root { --polygon-seal: ${shapePolygon('cookie-9')}; }\n@layer tokens { :root[data-theme="light"] .deep { ${deep} } }\n`)

// Only the signs in use, here and in the site's own files.
const own = (dir: string): string => readdirSync(dir, { withFileTypes: true }).map(d => d.isDirectory() ? (d.name === 'qx' ? '' : own(join(dir, d.name))) : /\.(vue|ts)$/.test(d.name) ? readFileSync(join(dir, d.name), 'utf8') : '').join('\n')
const code = [...files].filter(([f]) => f !== 'ui/icons/symbols.ts').map(([, t]) => t).join('\n')
const all = code + own('app')
files.set('ui/icons/symbols.ts', files.get('ui/icons/symbols.ts')!.split('\n').filter((line) => {
  const name = /^export const (\w+):/.exec(line)?.[1]
  return !name || new RegExp(`\\b${name}\\b`).test(all)
}).join('\n'))

// Only the words those files and the site's own ask for.
const keys = new Set([...all.matchAll(/["'`]([a-z][\w]*(?:\.[\w]+)+)["'`]/gi)].map(m => m[1]!))
const starts = [...all.matchAll(/`([a-z]\w*(?:\.\w+)*\.)\$\{/gi)].map(m => m[1]!)
type Node = string | { [key: string]: Node }
function keep(node: Node, path = ''): Node | undefined {
  if (keys.has(path) || starts.some(s => path.startsWith(s)))
    return node
  if (typeof node === 'string')
    return undefined
  const left = Object.entries(node).map(([k, v]) => [k, keep(v, path ? `${path}.${k}` : k)] as const).filter(([, v]) => v !== undefined)
  return left.length ? Object.fromEntries(left) as Node : undefined
}
files.set('i18n.json', `${JSON.stringify(Object.fromEntries(languages.map(l => [l, keep(JSON.parse(readFileSync(join(from, `i18n/${l}.json`), 'utf8')))])), null, 1)}\n`)

const commit = execFileSync('git', ['-C', from, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim()
files.set('SOURCE', `client ${commit}\nCopied by scripts/sync-app.ts. Do not edit.\n`)

rmSync(to, { recursive: true, force: true })
let size = 0
for (const [file, text] of files) {
  mkdirSync(dirname(join(to, file)), { recursive: true })
  writeFileSync(join(to, file), text)
  size += text.length
}
console.log(`${files.size} files, ${Math.round(size / 1024)} KiB, from ${commit}, in ${relative('.', to)}`)
