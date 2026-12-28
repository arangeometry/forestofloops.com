import Link from 'next/link'
import Mark from './Mark'

export function Arrow() {
  return <svg className="arrow-ne" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 10L10 2M3.5 2H10V8.5" /></svg>
}

export function Button({ href, children, ghost }) {
  const inside = <span>{children}{!ghost && <Arrow />}</span>
  const cls = ghost ? 'btn ghost' : 'btn'
  return href.startsWith('/') && !href.endsWith('.pdf') ? <Link className={cls} href={href}>{inside}</Link> : <a className={cls} href={href}>{inside}</a>
}

export function Strip({ items }) {
  return <ul className="strip">{items.map(([a, b]) => <li key={a}><span>{a}</span><span>{b}</span></li>)}</ul>
}

// Title block of every inner page, over a fading isometric grid.
export function PageHead({ title, lede, strip, back, jump }) {
  return (
    <section className="head">
      <div className="head-grid" aria-hidden="true" />
      {back && <Link href="/explore" className="back">Explore</Link>}
      <h1>{title}</h1>
      {lede && <p className="lede">{lede}</p>}
      {jump && <nav className="jump" aria-label="On this page">{jump.map(([h, t]) => <a key={h} href={h}>{t}</a>)}</nav>}
      {strip && <Strip items={strip} />}
    </section>
  )
}

export function Section({ n, label, title, lede, action, dark, children, id }) {
  return (
    <section className={dark ? 'sec dark' : 'sec'} id={id}>
      <i className="node l" aria-hidden="true" /><i className="node r" aria-hidden="true" />
      {n && <span className="sec-n" aria-hidden="true">{n}</span>}
      <div className="sec-head">
        <p className="label"><Mark />{label}</p>
        <div>
          <h2>{title}</h2>
          {lede && <div className="lede">{lede}</div>}
          {action && <p className="actions">{action}</p>}
        </div>
      </div>
      {children}
    </section>
  )
}

export function Card({ href, art, dark, kind, title, body, foot }) {
  const inner = (
    <>
      <div className={dark ? 'art night' : 'art'}>{art}</div>
      <div className="card-body">
        {kind && <p className="mono">{kind}</p>}
        <h3>{title}</h3>
        <p>{body}</p>
        <p className="card-foot mono"><span>{foot}</span><Arrow /></p>
      </div>
    </>
  )
  return <li>{href.startsWith('/') ? <Link href={href}>{inner}</Link> : <a href={href}>{inner}</a>}</li>
}

export function Rows({ items, head: H = 'h3' }) {
  return (
    <ol className="rows">
      {items.map((r, i) => (
        <li key={i}>
          <span className="mono">{String(i + 1).padStart(2, '0')}</span>
          <H className="row-title">{r.href ? <a href={r.href}>{r.title}</a> : r.title}</H>
          <div>{r.body}</div>
          {r.icon && <div className="row-icon">{r.icon}</div>}
        </li>
      ))}
    </ol>
  )
}
