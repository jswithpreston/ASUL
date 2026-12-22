'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import styles from './Header.module.css'

type MenuId = 'about' | 'programmes' | 'faculties'

type Props = {
  aboutPanel: ReactNode
  programmesPanel: ReactNode
  facultiesPanel: ReactNode
  applyHref: string
}

const Chevron = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
)

export function NavMenu({ aboutPanel, programmesPanel, facultiesPanel, applyHref }: Props) {
  const pathname = usePathname()
  const [open, setOpen] = useState<MenuId | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const triggers = useRef<Record<MenuId, HTMLButtonElement | null>>({ about: null, programmes: null, faculties: null })
  const navRef = useRef<HTMLElement>(null)
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  // Marks the nav as hydrated so the CSS-only hover fallback steps aside.
  useEffect(() => {
    navRef.current?.setAttribute('data-js', '')
  }, [])

  // Route change closes everything (state reset during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setOpen(null)
    setMobileOpen(false)
  }

  // Escape closes the menu and returns focus to its trigger; outside click closes.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (open) triggers.current[open]?.focus()
      setOpen(null)
    }
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onDown)
    }
  }, [open])

  const isDesktop = useCallback(() => window.matchMedia('(min-width:1021px)').matches, [])
  const enter = (id: MenuId) => {
    if (!isDesktop()) return
    clearTimeout(hoverTimer.current)
    setOpen(id)
  }
  const leave = (id: MenuId) => {
    if (!isDesktop()) return
    hoverTimer.current = setTimeout(() => setOpen((cur) => (cur === id ? null : cur)), 160)
  }

  const current = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
  const link = (href: string, label: string) => (
    <Link href={href} aria-current={current(href) ? 'page' : undefined}>
      {label}
    </Link>
  )

  const dropdown = (id: MenuId, label: string, href: string, panel: ReactNode) => (
    <div
      className={`${styles.dd} ${open === id ? styles.open : ''}`}
      onMouseEnter={() => enter(id)}
      onMouseLeave={() => leave(id)}
    >
      <button
        type="button"
        ref={(el) => {
          triggers.current[id] = el
        }}
        className={`${styles.ddt} ${current(href) ? styles.cur : ''}`}
        aria-expanded={open === id}
        aria-controls={`panel-${id}`}
        onClick={() => setOpen(open === id ? null : id)}
      >
        {label} <Chevron />
      </button>
      {/* Panels stay in the HTML (crawlable); CSS visibility removes closed ones from tab order. */}
      <div
        id={`panel-${id}`}
        className={`${styles.panel} ${id === 'faculties' ? styles.panelFaculties : ''} ${id === 'about' ? styles.panelAbout : ''}`}
      >
        {panel}
      </div>
    </div>
  )

  return (
    <>
      <nav
        ref={navRef}
        id="main-nav"
        className={`${styles.nav} ${mobileOpen ? styles.navOpen : ''}`}
        aria-label="Main"
      >
        {link('/', 'Home')}
        {dropdown('about', 'About', '/about', aboutPanel)}
        {dropdown('programmes', 'Programmes', '/programmes', programmesPanel)}
        {dropdown('faculties', 'Faculties', '/faculties', facultiesPanel)}
        {link('/admissions', 'Admissions')}
        {link('/contact', 'Contact')}
      </nav>
      <Link className={`btn btn-apply ${styles.apply}`} href={applyHref}>
        Apply now
      </Link>
      <button
        type="button"
        className={styles.burger}
        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={mobileOpen}
        aria-controls="main-nav"
        onClick={() => setMobileOpen((v) => !v)}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>
    </>
  )
}
