'use client'

import { useSyncExternalStore } from 'react'
import { HOURS, RESTAURANT } from '@/lib/constants'

function jsDayToHoursIndex(jsDay: number): number {
  return jsDay === 0 ? 6 : jsDay - 1
}

function subscribeToMinuteTick(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined') return () => {}
  const id = window.setInterval(onStoreChange, 60_000)
  return () => window.clearInterval(id)
}

function getHoursIndexSnapshot(): number {
  return jsDayToHoursIndex(new Date().getDay())
}

function getServerHoursIndexSnapshot(): number {
  return 0
}

export function AboutStrip() {
  const hoursIndex = useSyncExternalStore(
    subscribeToMinuteTick,
    getHoursIndexSnapshot,
    getServerHoursIndexSnapshot
  )

  const today = HOURS[hoursIndex]

  const addressParts = RESTAURANT.address.split(', ')
  const marketName =
    addressParts.length > 0
      ? (addressParts[addressParts.length - 1] ?? RESTAURANT.address)
      : RESTAURANT.address
  const unitHall =
    addressParts.length > 1
      ? addressParts.slice(0, -1).join(', ')
      : RESTAURANT.address
  const postcode = RESTAURANT.city.replace(/^Leeds\s+/i, '').trim()
  const locationDetail = `${unitHall} · ${postcode}`

  return (
    <section
      className="w-full border-y border-gold-border bg-surface py-12 px-8"
      aria-label="Ratings, location, and hours"
    >
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-10 sm:gap-x-8 lg:flex-nowrap lg:justify-center lg:gap-12">
        <a
          href={RESTAURANT.tripadvisor}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-w-[140px] basis-[calc(50%-12px)] flex-col items-center text-center transition-opacity hover:opacity-90 sm:basis-[calc(50%-16px)] lg:basis-0 lg:border-r lg:border-gold-border lg:pr-12 lg:min-w-0 lg:flex-1"
        >
          <p className="font-display text-[2.5rem] leading-none text-primary">
            {RESTAURANT.ratings.tripadvisor}
          </p>
          <p className="mt-2 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-muted">
            on TripAdvisor
          </p>
          <p className="mt-2 max-w-[12rem] text-[0.65rem] leading-snug text-muted">
            42 reviews · Travellers Choice
          </p>
        </a>

        <a
          href={RESTAURANT.uberEats}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-w-[140px] basis-[calc(50%-12px)] flex-col items-center text-center transition-opacity hover:opacity-90 sm:basis-[calc(50%-16px)] lg:basis-0 lg:border-r lg:border-gold-border lg:px-12 lg:min-w-0 lg:flex-1"
        >
          <p className="font-display text-[2.5rem] leading-none text-primary">
            {RESTAURANT.ratings.uberEats}
          </p>
          <p className="mt-2 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-muted">
            on Uber Eats
          </p>
          <p className="mt-2 text-[0.65rem] text-muted">
            {RESTAURANT.ratings.reviews} ratings
          </p>
        </a>

        <div className="flex min-w-[140px] basis-[calc(50%-12px)] flex-col items-center text-center sm:basis-[calc(50%-16px)] lg:basis-0 lg:border-r lg:border-gold-border lg:px-12 lg:min-w-0 lg:flex-1">
          <span className="text-2xl leading-none" aria-hidden>
            📍
          </span>
          <p className="mt-2 text-[0.9rem] font-medium text-primary">
            {marketName}
          </p>
          <p className="mt-2 text-[0.72rem] leading-snug text-muted">
            {locationDetail}
          </p>
        </div>

        <div className="flex min-w-[140px] basis-[calc(50%-12px)] flex-col items-center text-center sm:basis-[calc(50%-16px)] lg:basis-0 lg:min-w-0 lg:flex-1 lg:pl-12">
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.14em] text-muted">
            Opening Hours
          </p>
          {today.closed ? (
            <p className="mt-3 text-base font-medium text-muted">Closed Today</p>
          ) : (
            <>
              <p className="mt-3 text-base font-medium text-primary">Open Today</p>
              <p className="mt-1 text-base text-foreground">
                {today.open}–{today.close}
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
