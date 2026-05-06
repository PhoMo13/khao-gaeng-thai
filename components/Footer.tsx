'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useSyncExternalStore } from 'react'
import { HOURS, RESTAURANT } from '@/lib/constants'

function jsDayToHoursIndex(jsDay: number): number {
  return jsDay === 0 ? 6 : jsDay - 1
}

function subscribe(): () => void {
  return () => {}
}

function getTodayHoursIndex(): number {
  return jsDayToHoursIndex(new Date().getDay())
}

function getServerTodayHoursIndex(): number {
  return 0
}

const phoneHref = `tel:${RESTAURANT.phone.replace(/\s/g, '')}`
const mailHref = `mailto:${RESTAURANT.email}`

export function Footer() {
  const todayHoursIndex = useSyncExternalStore(
    subscribe,
    getTodayHoursIndex,
    getServerTodayHoursIndex
  )

  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-gold-border bg-[#0a0a0a] px-8 pb-8 pt-16">
      <div className="mx-auto max-w-[1100px]">
        <div className="grid gap-12 md:grid-cols-3 md:gap-10">
          <div>
            <Link href="/" className="inline-block">
              <Image
                src="/images/logo.jpg"
                alt="Khao Gaeng Thai — Thai Street Food Leeds"
                width={70}
                height={70}
                className="rounded-full"
              />
            </Link>
            <span className="mt-[0.8rem] block font-display text-[1.4rem] text-[#f5f5f5]">
              {RESTAURANT.name}
            </span>
            <p className="mt-2 text-[0.72rem] tracking-[0.1em] text-muted">
              Thai Street Food · Leeds Market
            </p>
            <p className="mt-[0.8rem] max-w-[260px] text-[0.8rem] leading-[1.8] text-muted">
              Authentic Bangkok street food cooked fresh to order in the heart of
              Leeds Kirkgate Market.
            </p>
            <nav
              className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.78rem]"
              aria-label="Footer sections"
            >
              <a href="#menu" className="text-muted transition-colors hover:text-primary">
                Menu
              </a>
              <a href="#order" className="text-muted transition-colors hover:text-primary">
                Order Online
              </a>
              <a href="#findus" className="text-muted transition-colors hover:text-primary">
                Find Us
              </a>
            </nav>
            <div className="mt-6 flex gap-4">
              <a
                href={RESTAURANT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary transition-opacity hover:opacity-70"
                aria-label="Khao Gaeng Thai on Instagram"
              >
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href={RESTAURANT.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary transition-opacity hover:opacity-70"
                aria-label="Khao Gaeng Thai on Facebook"
              >
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-primary">
              Hours
            </h3>
            <ul className="mt-4 list-none space-y-0 p-0">
              {HOURS.map((row, index) => {
                const isToday = index === todayHoursIndex
                return (
                  <li
                    key={row.day}
                    className="flex justify-between gap-4 border-b border-[rgba(232,184,75,0.1)] py-[0.6rem] text-[0.78rem] last:border-b-0"
                  >
                    <span
                      className={
                        isToday ? 'font-medium text-primary' : 'text-muted'
                      }
                    >
                      {row.day}
                    </span>
                    {row.closed ? (
                      <span
                        className={`italic ${isToday ? 'text-primary' : 'text-muted'}`}
                      >
                        Closed
                      </span>
                    ) : (
                      <span
                        className={`tabular-nums ${isToday ? 'text-primary' : 'text-muted'}`}
                      >
                        {row.open}–{row.close}
                      </span>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-primary">
              Find Us
            </h3>
            <div className="mt-4 space-y-0.5 text-[0.78rem] text-muted">
              <p>Unit 1, 1904 Hall</p>
              <p>Leeds Kirkgate Market</p>
              <p>George Street</p>
              <p>Leeds LS2 7HY</p>
            </div>
            <p className="mt-[0.8rem] font-display text-base text-primary">
              <a href={phoneHref} className="transition-opacity hover:opacity-90">
                {RESTAURANT.phone}
              </a>
            </p>
            <p className="mt-2">
              <a
                href={mailHref}
                className="text-[0.78rem] text-muted underline-offset-2 transition-opacity hover:opacity-90"
              >
                {RESTAURANT.email}
              </a>
            </p>
            <a
              href={RESTAURANT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-[0.8rem] inline-flex min-h-[44px] items-center gap-2 text-[0.75rem] tracking-[0.1em] text-primary transition-opacity hover:opacity-90"
            >
              Get Directions
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden
              >
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[rgba(232,184,75,0.1)] pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <p className="text-[0.72rem] text-muted">
            © {year} {RESTAURANT.name}. All rights reserved.
          </p>
          <p className="text-[0.72rem] text-muted">
            Unit 1, Leeds Kirkgate Market · LS2 7HY
          </p>
        </div>
      </div>
    </footer>
  )
}
