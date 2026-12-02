import { Fragment, useState } from 'react'
import SmartLink from './SmartLink.jsx'
import ContactCard, { Socials } from './ContactCard.jsx'
import { ArrowIcon } from './Icons.jsx'
import { BriefForm, FeedbackForm } from './Forms.jsx'

/* ---------- inline text with links ---------- */

// Turns plain text into text + <SmartLink> wherever one of the block's links matches.
export function Linked({ text, links = [] }) {
  if (!links.length) return text
  const parts = []
  let rest = text
  let key = 0
  while (rest) {
    let best = null
    for (const l of links) {
      if (!l.text) continue
      const i = rest.indexOf(l.text)
      if (i >= 0 && (!best || i < best.i)) best = { i, l }
    }
    if (!best) { parts.push(rest); break }
    const { i, l } = best
    const end = l.prefix ? rest.length : i + l.text.length
    if (i > 0) parts.push(rest.slice(0, i))
    parts.push(<SmartLink key={key++} href={l.href}>{rest.slice(i, end)}</SmartLink>)
    rest = rest.slice(end)
  }
  return parts
}

function Items({ items, links }) {
  const out = []
  let list = null
  items.forEach((it, i) => {
    if (it.tag === 'li') {
      if (!list) { list = []; out.push({ list }) }
      list.push(it)
      return
    }
    list = null
    out.push(it)
  })
  return out.map((it, i) => {
    if (it.list) {
      return (
        <ul key={i} className="ticks">
          {it.list.map((li, j) => <li key={j}><Linked text={li.text} links={links} /></li>)}
        </ul>
      )
    }
    const Tag = /^h[1-6]$/.test(it.tag) ? it.tag : 'p'
    return <Tag key={i}><Linked text={it.text} links={links} /></Tag>
  })
}

/* ---------- individual blocks ---------- */

function Heading({ b }) {
  const Tag = `h${b.level}`
  const lines = b.text.split('\n')
  const content = lines.map((l, i) => <Fragment key={i}>{i > 0 && <br />}{l}</Fragment>)
  if (b.imgs) {
    // "Sound is emotion…" statement with animated GIFs
    return (
      <div className="statement">
        {b.imgs.map((im, i) => <img key={i} src={im.src} alt={im.alt} loading="lazy" />)}
        <Tag>{content}</Tag>
      </div>
    )
  }
  return (
    <Tag className={`hd hd-${b.level}`}>
      {b.href ? <SmartLink href={b.href}>{content}</SmartLink> : content}
    </Tag>
  )
}

function Button({ b, variant }) {
  return (
    <SmartLink href={b.href} className={`btn ${variant || ''}`}>
      {b.text} <ArrowIcon width="18" height="18" />
    </SmartLink>
  )
}

function Info({ b }) {
  const Tag = `h${Math.max(2, b.level)}`
  const body = (
    <>
      {b.icon && <img className="info-icon" src={b.icon} alt="" loading="lazy" width="48" height="48" />}
      <Tag className="info-title">{b.title}</Tag>
      {b.items.length > 0 && <div className="info-body"><Items items={b.items} links={b.links} /></div>}
      {b.cta && <SmartLink href={b.cta.href} className="btn btn-sm">{b.cta.text} <ArrowIcon width="16" height="16" /></SmartLink>}
      {b.href && <span className="info-arrow"><ArrowIcon /></span>}
    </>
  )
  const cls = `info-card${b.items.length ? '' : ' is-short'}${b.href ? ' is-link' : ''}`
  return b.href ? <SmartLink href={b.href} className={cls}>{body}</SmartLink> : <div className={cls}>{body}</div>
}

function Faq({ b }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="faq">
      {b.items.map((it, i) => (
        <div key={i} className={`faq-item${open === i ? ' is-open' : ''}`}>
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            <span>{it.q}</span><span className="faq-plus" aria-hidden="true" />
          </button>
          <div className="faq-a" hidden={open !== i}>
            {Array.isArray(it.a) ? it.a.map((p, j) => <p key={j}>{p}</p>) : <p>{it.a}</p>}
          </div>
        </div>
      ))}
    </div>
  )
}

function Tabs({ b }) {
  const [i, setI] = useState(0)
  return (
    <div className="tabs">
      <div className="tab-list" role="tablist">
        {b.items.map((t, j) => (
          <button key={j} role="tab" aria-selected={i === j} className={i === j ? 'is-active' : ''} onClick={() => setI(j)}>
            {t.label}
          </button>
        ))}
      </div>
      <img className="tab-img" src={b.items[i].src} alt={b.items[i].alt} loading="lazy" />
    </div>
  )
}

export function Block({ b }) {
  switch (b.type) {
    case 'heading': return <Heading b={b} />
    case 'text': return <div className="rich"><Items items={b.items} links={b.links} /></div>
    case 'button': return <Button b={b} />
    case 'link': return <SmartLink href={b.href} className="text-link">{b.text} <ArrowIcon width="16" height="16" /></SmartLink>
    case 'image': return <img className="img" src={b.src} alt={b.alt} loading="lazy" />
    case 'video': return <video className="img" src={b.src} autoPlay muted loop playsInline poster="/uploads/2025/11/main-video-poster.jpg" />
    case 'info': return <Info b={b} />
    case 'faq': return <Faq b={b} />
    case 'tabs': return <Tabs b={b} />
    case 'numlist': return <ol className="numlist">{b.items.map((t, i) => <li key={i}><span>{String(i + 1).padStart(2, '0')}</span>{t}</li>)}</ol>
    case 'divider': return <hr className="divider" />
    case 'contact': return <ContactCard />
    case 'social': return <Socials />
    case 'form': return b.variant === 'brief' ? <BriefForm /> : <FeedbackForm />
    default: return null
  }
}

/* ---------- grouping consecutive blocks into layouts ---------- */

const isMedia = (b) => b.type === 'image' || b.type === 'video'

// Splits a flat block list into layout groups.
export function groupBlocks(blocks) {
  const groups = []
  let i = 0
  while (i < blocks.length) {
    const b = blocks[i]
    if (b.type === 'info') {
      const cards = []
      while (i < blocks.length && blocks[i].type === 'info') cards.push(blocks[i++])
      groups.push({ kind: 'cards', cards })
      continue
    }
    if (b.type === 'step') {
      const steps = []
      while (i < blocks.length && blocks[i].type === 'step') steps.push(blocks[i++])
      groups.push({ kind: 'steps', steps })
      continue
    }
    if (isMedia(b)) {
      const media = []
      while (i < blocks.length && isMedia(blocks[i])) media.push(blocks[i++])
      const content = []
      while (i < blocks.length && !isMedia(blocks[i])) content.push(blocks[i++])
      if (media.length > 1 || !content.length) {
        groups.push({ kind: 'gallery', media })
        if (content.length) groups.push(...groupBlocks(content))
      } else {
        groups.push({ kind: 'media', media: media[0], content })
      }
      continue
    }
    const flow = []
    while (i < blocks.length && !['info', 'step'].includes(blocks[i].type) && !isMedia(blocks[i])) flow.push(blocks[i++])
    groups.push({ kind: 'flow', blocks: flow })
  }
  return groups
}

function Cards({ cards }) {
  const long = cards.some((c) => c.items.length > 2)
  const cols = long ? Math.min(cards.length, 2) : Math.min(cards.length, cards.length === 4 ? 4 : 3)
  return <div className={`cards cols-${cols}`}>{cards.map((c, i) => <Info key={i} b={c} />)}</div>
}

export function Group({ g, index = 0 }) {
  if (g.kind === 'cards') return <Cards cards={g.cards} />
  if (g.kind === 'steps') {
    return (
      <ol className="steps">
        {g.steps.map((s, i) => <li key={i}><span className="step-num">{s.num}</span><span>{s.text}</span></li>)}
      </ol>
    )
  }
  if (g.kind === 'gallery') {
    return <div className={`gallery n-${g.media.length}`}>{g.media.map((m, i) => <Block key={i} b={m} />)}</div>
  }
  if (g.kind === 'media') {
    return (
      <div className={`media-row${index % 2 ? ' is-reverse' : ''}`}>
        <div className="media-col"><Block b={g.media} /></div>
        <div className="content-col">{groupBlocks(g.content).map((sg, i) => <Group key={i} g={sg} />)}</div>
      </div>
    )
  }
  return <div className="flow">{g.blocks.map((b, i) => <Block key={i} b={b} />)}</div>
}
