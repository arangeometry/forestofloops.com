'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { nav, site } from '../lib/content'
import Mark from './Mark'

export default function Header() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [path])
  const current = (href) => (href === '/' ? path === '/' : path.startsWith(href))

  return (
    <header className="site-header" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="bar-inner">
        <Link href="/" className="brand"><Mark />{site.name}</Link>
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={open ? 'open' : ''} aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={current(n.href) ? 'page' : undefined}>{n.label}</Link>
          ))}
        </nav>
        <Link className="btn small" href="/curriculum-vitae#contact"><span>Contact</span></Link>
      </div>
    </header>
  )
}
