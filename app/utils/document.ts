import { Marked, type Tokens } from 'marked'

const files = import.meta.glob<string>('~~/content/*/*.md', { query: '?raw', import: 'default', eager: true })
const texts = Object.fromEntries(Object.entries(files).map(([path, text]) => [path.split('/').slice(-2).join('/'), text]))

const plain = (html: string) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
const slug = (html: string) => plain(html).toLowerCase().replace(/^\d+\.\s+/, '').replace(/[^\p{L}\d\s-]/gu, '').replace(/\s+/g, '-')
const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// French puts a space that does not break before ; : ? ! » % and inside its numbers. Commands stay as they are.
const spaced = (text: string) => text.replace(/```[\s\S]*?```|(?<=\d) (?=\d{3}(?!\d))| (?=[;:?!»%](?:\s|[.,)*|]|$))|(?<=«) /gm, found => found === ' ' ? '\u00A0' : found)

/** The scene a text asks for: `<!-- scene: name -->`. */
export function sceneOf(id: string) {
  const name = /<!-- scene: (\w+) -->/.exec(texts[`en/${id}.md`] ?? '')?.[1]
  return name && name in scenes ? name as SceneName : undefined
}

export interface Section { id: string, title: string, text: string }

/** A text of content/, as HTML with the list of its parts. In English where the language has none yet. */
export function readDocument(id: string, lang: Language, copy = '') {
  const own = `${lang}/${id}.md` in texts
  const source = texts[own ? `${lang}/${id}.md` : `en/${id}.md`]
  if (!source)
    throw createError({ statusCode: 404, fatal: true })

  const sections: Section[] = []
  const marked = new Marked({ gfm: true })
  marked.use({
    // `## Title {#name}`: a fixed name, the same in every language, for the links that point to it.
    renderer: {
      heading({ tokens, depth }: Tokens.Heading) {
        const [, html, fixed] = /^([\s\S]*?)(?:\s*\{#([\w-]+)\})?$/.exec(this.parser.parseInline(tokens))!
        const name = fixed ?? slug(html!)
        if (depth === 2)
          sections.push({ id: name, title: plain(html!), text: '' })
        return `<h${depth} id="${name}">${html}</h${depth}>\n`
      },
      link({ href, tokens }: Tokens.Link) {
        const page = href.startsWith('/') && !href.startsWith('/.')
        return `<a href="${page ? localePath(lang, href) : href}"${/^https?:/.test(href) ? ' rel="noopener"' : ''}>${this.parser.parseInline(tokens)}</a>`
      },
      // Comments are for us, but `<!-- scene: name -->`, which puts a drawing at the top of the page (sceneOf).
      html: ({ text }: Tokens.HTML | Tokens.Tag) => (text.startsWith('<!--') ? '' : text),
      code({ text, lang: label }: Tokens.Code) {
        return `<div class="code"><header><span>${label || ''}</span><button type="button" data-copy>${copy}</button></header><pre tabindex="0"><code>${escape(text)}</code></pre></div>\n`
      },
      // An option such as --copy-to does not break after its first hyphen.
      codespan: ({ text }: Tokens.Codespan) => `<code${text.length < 24 ? ' class="short"' : ''}>${escape(text)}</code>`,
      table(token: Tokens.Table) {
        // On a phone, three columns become one card a row, each cell under the name of its column.
        const wide = token.header.length > 2
        const row = (cells: Tokens.TableCell[], tag: string) => `<tr>${cells.map((c, i) => `<${tag}${tag === 'td' && i && wide ? ` data-label="${escape(token.header[i]!.text)}"` : ''}>${this.parser.parseInline(c.tokens)}</${tag}>`).join('')}</tr>`
        return `<div class="table${wide ? ' wide' : ''}" tabindex="0"><table><thead>${row(token.header, 'th')}</thead><tbody>${token.rows.map(r => row(r, 'td')).join('')}</tbody></table></div>\n`
      },
    },
  })
  const html = marked.parse(lang === 'fr' ? spaced(source) : source) as string
  // The words of each part, for the search.
  const read = (part: string) => plain(part.replace(/^[^<]*<\/h2>|<header>[\s\S]*?<\/header>/g, '').replace(/></g, '> <'))
  const [before = '', ...parts] = html.split(/<h2 [^>]*>/)
  parts.forEach((part, i) => { sections[i]!.text = read(part) })
  return { html, sections, before: read(before), lang: own ? lang : 'en' as const }
}
