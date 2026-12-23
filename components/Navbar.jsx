import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { useEffect, useRef, useState } from 'react'
import { navLinks, calendar } from '../data/site'
import styles from './Navbar.module.css'
import prefix from '../utils/prefix'

export default function Navbar() {
  const { pathname } = useRouter()
  const [open, setOpen] = useState(null) // null, 'menu' (phone) or 'activities' (desktop)
  const navRef = useRef(null)
  const buttons = useRef({})

  const toggle = (name) => setOpen((current) => (current === name ? null : name))
  const close = () => setOpen(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(null)
      buttons.current[open]?.focus()
    }
    const onPointer = (e) => {
      if (!navRef.current?.contains(e.target)) setOpen(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  const navLink = (link) => (
    <Link
      href={link.href}
      className={styles.link}
      aria-current={pathname === link.href ? 'page' : undefined}
      onClick={close}
    >
      {link.label}
    </Link>
  )

  const pages = navLinks.filter((link) => !link.children)
  const groups = navLinks.filter((link) => link.children)

  return (
    <header className={styles.nav} ref={navRef}>
      <div className={`wrap ${styles.bar}`}>
        <Link href="/" className={styles.logo} onClick={close}>
          <Image
            src={`${prefix}/images/gsoblackgold.png`}
            alt=""
            width={158}
            height={72}
            loading="eager"
            className={styles.logoImg}
          />
          Purdue ChE GSO
        </Link>

        <nav className={styles.links} aria-label="Main">
          {pages.map((link) => (
            <span key={link.href}>{navLink(link)}</span>
          ))}
          {groups.map((group) => (
            <div key={group.label} className={styles.dropdown}>
              <button
                type="button"
                ref={(el) => { buttons.current.activities = el }}
                className={styles.link}
                data-current={group.children.some((c) => c.href === pathname) || undefined}
                aria-expanded={open === 'activities'}
                aria-controls="activities-menu"
                onClick={() => toggle('activities')}
              >
                {group.label}
                <svg width="11" height="7" viewBox="0 0 11 7" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M1 1l4.5 4.5L10 1" />
                </svg>
              </button>
              <ul id="activities-menu" className={styles.dropMenu} hidden={open !== 'activities'}>
                {group.children.map((child) => (
                  <li key={child.href}>{navLink(child)}</li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <a href={calendar.view} target="_blank" rel="noreferrer" className={`btn btn-gold ${styles.cta}`}>
          Calendar
        </a>

        <button
          type="button"
          ref={(el) => { buttons.current.menu = el }}
          className={styles.menuButton}
          aria-expanded={open === 'menu'}
          aria-controls="phone-menu"
          onClick={() => toggle('menu')}
        >
          {open === 'menu' ? 'Close' : 'Menu'}
        </button>
      </div>

      <nav id="phone-menu" className={styles.panel} aria-label="Menu" hidden={open !== 'menu'}>
        <a href={calendar.view} target="_blank" rel="noreferrer" className="btn btn-gold">
          Open the GSO calendar
        </a>
        <ul className={styles.panelPages}>
          {pages.map((link) => (
            <li key={link.href}>{navLink(link)}</li>
          ))}
        </ul>
        {groups.map((group) => (
          <div key={group.label}>
            <h2 className={styles.panelTitle}>{group.label}</h2>
            <ul className={styles.panelGroup}>
              {group.children.map((child) => (
                <li key={child.href}>{navLink(child)}</li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </header>
  )
}
