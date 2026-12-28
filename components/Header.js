'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { nav, site } from '../lib/content'
import Mark from './Mark'

export default function Header() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => setOpen(false), [path])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const banner = nav.some((n) => n.banner && n.href === path)
  const cls = ['site-header', banner && 'on-banner', (scrolled || open) && 'solid'].filter(Boolean).join(' ')
  const current = (href) => (href === '/' ? path === '/' : path.startsWith(href))

  return (
    <header className={cls} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <Link href="/" className="brand"><Mark />{site.name}</Link>
      <button type="button" className="menu-btn" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="site-nav" className={open ? 'open' : ''} aria-label="Main">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} aria-current={current(n.href) ? 'page' : undefined}>{n.label}</Link>
        ))}
      </nav>
    </header>
  )
}
