import { Marked, type Tokens } from 'marked'

const files = import.meta.glob<string>('~~/content/*/*.md', { query: '?raw', import: 'default', eager: true })
const texts = Object.fromEntries(Object.entries(files).map(([path, text]) => [path.split('/').slice(-2).join('/'), text]))

const plain = (html: string) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
const slug = (html: string) => plain(html).toLowerCase().replace(/^\d+\.\s+/, '').replace(/[^\p{L}\d\s-]/gu, '').replace(/\s+/g, '-')
const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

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
      code({ text, lang: label }: Tokens.Code) {
        return `<div class="code"><header><span>${label || ''}</span><button type="button" data-copy>${copy}</button></header><pre tabindex="0"><code>${escape(text)}</code></pre></div>\n`
      },
      table(token: Tokens.Table) {
        const row = (cells: Tokens.TableCell[], tag: string) => `<tr>${cells.map(c => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`).join('')}</tr>`
        return `<div class="table" tabindex="0"><table><thead>${row(token.header, 'th')}</thead><tbody>${token.rows.map(r => row(r, 'td')).join('')}</tbody></table></div>\n`
      },
    },
  })
  const html = marked.parse(source) as string
  // The words of each part, for the search.
  html.split(/<h2 [^>]*>/).slice(1).forEach((part, i) => { sections[i]!.text = plain(part.replace(/^[\s\S]*?<\/h2>/, '').replace(/<header>[\s\S]*?<\/header>/g, '').replace(/></g, '> <')) })
  return { html, sections, lang: own ? lang : 'en' as const }
}
