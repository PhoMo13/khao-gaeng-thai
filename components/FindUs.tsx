'use client'

import Image from 'next/image'
import { useMemo, useSyncExternalStore } from 'react'
import { HOURS, RESTAURANT } from '@/lib/constants'

const phoneHref = `tel:${RESTAURANT.phone.replace(/\s/g, '')}`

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

export function FindUs() {
  const todayHoursIndex = useSyncExternalStore(
    subscribe,
    getTodayHoursIndex,
    getServerTodayHoursIndex
  )

  const addressLines = useMemo(() => {
    const parts = RESTAURANT.address.split(', ')
    const line1 =
      parts.length >= 2 ? `${parts[0]}, ${parts[1]}` : RESTAURANT.address
    const line2 =
      parts.length >= 3 ? parts.slice(2).join(', ') : RESTAURANT.address
    const line3 = `George Street, ${RESTAURANT.city}`
    return [line1, line2, line3] as const
  }, [])

  return (
    <section id="findus" className="bg-background" aria-labelledby="find-us-heading">
      <div className="relative mb-12 h-[300px] w-full overflow-hidden rounded-[2px]">
        <Image
          src="/images/the_stall.jpg"
          alt="Khao Gaeng Thai stall Unit 1 Leeds Kirkgate Market"
          fill
          className="object-cover"
          style={{ objectPosition: 'center 40%' }}
          sizes="100vw"
        />
      </div>
      <div className="mx-auto max-w-[1100px] px-6 pb-16 md:px-8 md:pb-24">
        <header className="mb-12 text-center md:mb-14">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 shrink-0 bg-primary md:w-12" aria-hidden />
            <p className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-primary sm:text-[0.8rem]">
              Come Visit Us
            </p>
          </div>
          <h2
            id="find-us-heading"
            className="font-display font-light leading-[1.05] tracking-tight text-[clamp(2.5rem,5vw,4rem)] text-[#f5f5f5]"
          >
            Find <span className="italic text-primary">Us</span>
          </h2>
        </header>

        <div className="grid gap-10 md:grid-cols-2 md:items-start md:gap-12 lg:gap-14">
          <div className="min-w-0">
            <div className="overflow-hidden rounded-[2px] border border-gold-border">
              <div
                style={{
                  filter: 'grayscale(50%) invert(85%) contrast(85%)',
                }}
              >
                <iframe
                  title="Khao Gaeng Thai at Leeds Kirkgate Market — map"
                  src={RESTAURANT.mapsEmbed}
                  className="h-[420px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-10">
            <div>
              <div className="flex gap-3">
                <span className="mt-0.5 shrink-0 text-lg" aria-hidden>
                  📍
                </span>
                <div className="space-y-1 text-[0.9rem] leading-snug text-[#f5f5f5]">
                  <p>{addressLines[0]}</p>
                  <p>{addressLines[1]}</p>
                  <p>{addressLines[2]}</p>
                </div>
              </div>
              <a
                href={RESTAURANT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-primary transition-opacity hover:opacity-90"
              >
                Get Directions
                <svg
                  className="h-4 w-4"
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

            <div>
              <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-primary">
                Inside the Market
              </h3>
              <p className="mt-3 text-[0.82rem] leading-[1.8] text-muted">
                Enter from George Street. We&apos;re in the 1904 Hall — Unit 1,
                just inside the main entrance on your left.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <span className="mt-0.5 shrink-0 text-lg" aria-hidden>
                📞
              </span>
              <a
                href={phoneHref}
                className="font-display text-[1.1rem] text-primary transition-opacity hover:opacity-90"
              >
                {RESTAURANT.phone}
              </a>
            </div>

            <div>
              <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-primary">
                Opening Hours
              </h3>
              <ul className="mt-4 list-none p-0">
                {HOURS.map((row, index) => {
                  const isToday = index === todayHoursIndex
                  return (
                    <li
                      key={row.day}
                      className={`flex items-baseline justify-between gap-4 border-b border-[rgba(232,184,75,0.1)] py-[0.6rem] text-[0.9rem] ${
                        isToday ? 'text-primary' : 'text-[#f5f5f5]'
                      }`}
                    >
                      <span
                        className={`font-medium ${isToday ? 'text-primary' : 'text-[#f5f5f5]'}`}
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
                          className={`text-right tabular-nums ${isToday ? 'text-primary' : 'text-[#f5f5f5]'}`}
                        >
                          {row.open}–{row.close}
                        </span>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
