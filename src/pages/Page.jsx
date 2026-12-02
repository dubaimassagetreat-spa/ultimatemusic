import { Helmet } from 'react-helmet-async'
import { Block, Group, groupBlocks } from '../components/Blocks.jsx'
import { SITE_URL } from '../site.js'

const COL_OK = ['heading', 'text', 'link', 'button', 'divider']

function topicColumns(blocks) {
  if (blocks.some((b) => !COL_OK.includes(b.type))) return null
  const heads = blocks.filter((b) => b.type === 'heading')
  if (heads.length < 2) return null
  // the sub-topic level is the most frequent heading level
  const freq = {}
  heads.forEach((h) => { freq[h.level] = (freq[h.level] || 0) + 1 })
  const level = Number(Object.entries(freq).sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]?.[0])
  if (!level || freq[level] < 2) return null
  const first = blocks.findIndex((b) => b.type === 'heading' && b.level === level)
  const intro = blocks.slice(0, first)
  const groups = []
  blocks.slice(first).forEach((b) => {
    if (b.type === 'heading' && b.level === level) groups.push([])
    groups[groups.length - 1].push(b)
  })
  // trailing button after the last topic belongs under the grid, not inside a column
  return { intro, groups }
}

const shortIntro = (sec) =>
  sec.blocks.length <= 2 &&
  sec.blocks[0].type === 'heading' &&
  sec.blocks.slice(1).every((b) => b.type === 'link' || b.type === 'button' || (b.type === 'text' && b.items.reduce((n, it) => n + it.text.length, 0) < 120))

function Hero({ section, isHome }) {
  const blocks = section.blocks
  const h1 = blocks.find((b) => b.type === 'heading' && b.level === 1)
  const rest = blocks.filter((b) => b !== h1 && b.type !== 'divider')

  if (isHome) {
    const intro = rest.find((b) => b.type === 'heading' && b.level === 5)
    const labels = rest.filter((b) => b.type === 'heading' && b.level === 6)
    const meta = []
    for (let i = 0; i < labels.length; i += 2) meta.push([labels[i], labels[i + 1]])
    const media = rest.filter((b) => b.type === 'image')
    return (
      <section className="hero hero-home">
        <div className="container hero-grid">
          <p className="hero-intro">{intro?.text}</p>
          <div>
            <h1>{h1.text}</h1>
            <dl className="hero-meta">
              {meta.map(([k, v], i) => (
                <div key={i}>
                  <dt>{k.text}</dt>
                  <dd>{v.href ? <a href={v.href}>{v.text}</a> : v.text.includes('@') ? <a href={`mailto:${v.text}`}>{v.text}</a> : v.text.startsWith('+') ? <a href={`tel:${v.text.replace(/\s/g, '')}`}>{v.text}</a> : v.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="hero-media">{media.map((m, i) => <Block key={i} b={m} />)}</div>
      </section>
    )
  }

  const media = rest.filter((b) => b.type === 'image')
  const text = rest.filter((b) => b.type !== 'image')
  return (
    <section className={`hero${section.bg ? ' has-bg' : ''}`} style={section.bg ? { '--hero-bg': `url(${section.bg})` } : undefined}>
      <div className="container">
        <div className="hero-text">
          {h1 && <h1>{h1.text}</h1>}
          {text.map((b, i) => <Block key={i} b={b} />)}
        </div>
        {media.length > 0 && <div className="hero-media-inline">{media.map((m, i) => <Block key={i} b={m} />)}</div>}
      </div>
    </section>
  )
}

function ContactSection({ section }) {
  const idx = section.blocks.findIndex((b) => b.type === 'contact')
  const left = section.blocks.slice(0, idx)
  return (
    <section className="section cta-section">
      <div className="container cta-grid">
        <div className="flow">{left.map((b, i) => <Block key={i} b={b} />)}</div>
        <Block b={section.blocks[idx]} />
      </div>
    </section>
  )
}

function Section({ section, n }) {
  const blocks = section.blocks
  if (blocks.some((b) => b.type === 'contact')) return <ContactSection section={section} />

  // Repeated "heading + text" sub-topics with no media: lay them out as columns.
  const cols = topicColumns(blocks)
  if (cols) {
    return (
      <section className={`section ${n % 2 ? 'alt' : ''}`}>
        <div className="container">
          {cols.intro.length > 0 && <div className="flow">{cols.intro.map((b, i) => <Block key={i} b={b} />)}</div>}
          <div className={`split cols-${Math.min(cols.groups.length, cols.groups.length === 4 ? 4 : 3)}`}>
            {cols.groups.map((c, i) => <div key={i} className="flow">{c.map((b, j) => <Block key={j} b={b} />)}</div>)}
          </div>
        </div>
      </section>
    )
  }

  let mediaIndex = 0
  const groups = groupBlocks(blocks)
  return (
    <section className={`section ${n % 2 ? 'alt' : ''}`}>
      <div className="container">
        {groups.map((g, i) => <Group key={i} g={g} index={g.kind === 'media' ? mediaIndex++ : 0} />)}
      </div>
    </section>
  )
}

export default function Page({ page }) {
  const [hero, ...rest] = page.sections
  // Sections that are only a heading belong with the next section (e.g. "Our Event Technology Services" + cards).
  const merged = []
  rest.forEach((s) => {
    const prev = merged[merged.length - 1]
    if (prev && !prev.merged && shortIntro(prev) && !s.blocks.some((b) => b.type === 'contact')) {
      merged[merged.length - 1] = { ...s, merged: true, blocks: [...prev.blocks, ...s.blocks] }
    } else merged.push(s)
  })
  const legal = ['privacy-policy', 'terms-of-use', 'cookie-policy'].includes(page.key)

  return (
    <>
      <Helmet>
        <title>{page.title}</title>
        <meta name="description" content={page.description} />
        <link rel="canonical" href={SITE_URL + page.path} />
        <meta property="og:title" content={page.title} />
        <meta property="og:description" content={page.description} />
        <meta property="og:url" content={SITE_URL + page.path} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={`${SITE_URL}/uploads/2026/01/Ultimate-music-Dubai-main.webp`} />
      </Helmet>
      <Hero section={hero} isHome={page.key === 'home'} />
      {legal ? (
        <section className="section"><div className="container narrow">{merged.map((s) => s.blocks.map((b, i) => <Block key={i} b={b} />))}</div></section>
      ) : (
        merged.map((s, i) => <Section key={i} section={s} n={i} />)
      )}
    </>
  )
}
