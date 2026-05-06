'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { RESTAURANT } from '@/lib/constants'

const navLinks = [
  { label: 'Menu', href: '#menu' },
  { label: 'Find Us', href: '#findus' },
] as const

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 border-b ${
        scrolled
          ? 'scrolled border-[rgba(232,184,75,0.15)] bg-[rgba(15,15,15,0.95)] backdrop-blur-[16px]'
          : 'border-transparent bg-transparent'
      }`}
      style={{ transition: 'background 0.4s ease' }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center"
          onClick={closeMenu}
        >
          <Image
            src="/images/logo.jpg"
            alt="Khao Gaeng Thai — Thai Street Food Leeds"
            width={64}
            height={64}
            className="rounded-full"
          />
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-[44px] items-center rounded-md px-3 py-2 text-sm font-medium text-foreground/90 transition-colors hover:bg-surface-2 hover:text-primary"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#order"
            className="ml-2 inline-flex min-h-[44px] items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-background shadow-sm transition-opacity hover:opacity-90"
          >
            Order online
          </a>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href="#order"
            onClick={closeMenu}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md bg-primary px-4 py-2 text-xs font-semibold text-background"
          >
            Order
          </a>
          <button
            type="button"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-gold-border bg-surface-2 p-2 text-foreground transition-colors hover:border-primary/40 hover:text-primary"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? (
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden
              >
                <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" />
              </svg>
            ) : (
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden
              >
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-nav"
          className="border-t border-gold-border bg-surface px-4 py-4 md:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile primary">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="flex min-h-[44px] items-center rounded-md px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-surface-2 hover:text-primary"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#order"
              className="flex min-h-[44px] items-center rounded-md px-3 py-3 text-base font-semibold text-primary transition-colors hover:bg-surface-2"
              onClick={closeMenu}
            >
              Order online
            </a>
            <a
              href={RESTAURANT.deliveroo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-center rounded-md px-3 py-3 text-base font-medium text-muted transition-colors hover:bg-surface-2 hover:text-primary"
              onClick={closeMenu}
            >
              Deliveroo
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
