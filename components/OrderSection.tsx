import { RESTAURANT } from '@/lib/constants'

const phoneHref = `tel:${RESTAURANT.phone.replace(/\s/g, '')}`

export function OrderSection() {
  return (
    <section
      id="order"
      className="border-y border-gold-border bg-surface py-16 px-6 md:py-24 md:px-8"
      aria-labelledby="order-heading"
    >
      <div className="mx-auto max-w-[800px]">
        <header className="mb-12 text-center md:mb-14">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 shrink-0 bg-primary md:w-12" aria-hidden />
            <p className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-primary sm:text-[0.8rem]">
              Hungry?
            </p>
          </div>
          <h2
            id="order-heading"
            className="font-display font-light leading-[1.05] tracking-tight text-[clamp(2.5rem,5vw,4rem)] text-[#f5f5f5]"
          >
            Order <span className="italic text-primary">Online</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[500px] text-[0.85rem] leading-relaxed text-muted">
            Order delivery straight to your door or collect from us at Leeds Kirkgate
            Market. Fresh, fast, authentic.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          <article className="flex flex-col items-center rounded-[2px] border border-gold-border bg-surface-2 p-10 text-center">
            <h3 className="font-display text-3xl font-normal text-[#f5f5f5] sm:text-[2rem]">
              Uber Eats
            </h3>
            <p className="mt-3 text-sm font-medium text-primary">
              ⭐ {RESTAURANT.ratings.uberEats} · {RESTAURANT.ratings.reviews}{' '}
              ratings
            </p>
            <p className="mt-5 max-w-[280px] text-[0.82rem] leading-relaxed text-muted">
              Order delivery or collection through Uber Eats. Fast, tracked, reliable.
            </p>
            <a
              href={RESTAURANT.uberEats}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex min-h-[44px] w-full items-center justify-center rounded-sm bg-primary py-3 text-center text-sm font-semibold text-background shadow-md transition-transform hover:-translate-y-0.5 hover:shadow-[0_12px_40px_-8px_rgba(232,184,75,0.45)]"
            >
              Order on Uber Eats
            </a>
          </article>

          <article className="flex flex-col items-center rounded-[2px] border border-gold-border bg-surface-2 p-10 text-center">
            <h3 className="font-display text-3xl font-normal text-[#f5f5f5] sm:text-[2rem]">
              Deliveroo
            </h3>
            <p className="mt-3 text-sm font-medium text-primary">
              🛵 Fast Delivery · Leeds
            </p>
            <p className="mt-5 max-w-[280px] text-[0.82rem] leading-relaxed text-muted">
              Order on Deliveroo for quick delivery across Leeds city centre.
            </p>
            <a
              href={RESTAURANT.deliveroo}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex min-h-[44px] w-full items-center justify-center rounded-sm border border-primary bg-transparent py-3 text-center text-sm font-semibold text-primary transition-colors hover:bg-primary/10"
            >
              Order on Deliveroo
            </a>
          </article>
        </div>

        <div className="mt-10 flex flex-col gap-6 rounded-[2px] border border-gold-border bg-background px-8 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8 md:px-8">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-border bg-surface text-primary"
              aria-hidden
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </span>
            <div className="min-w-0 text-left">
              <p className="text-[0.85rem] leading-relaxed text-muted">
                Prefer to call ahead? Ring us and we&apos;ll have it ready.
              </p>
              <p className="mt-1 font-display text-[1.2rem] text-primary">
                <a href={phoneHref} className="transition-opacity hover:opacity-90">
                  {RESTAURANT.phone}
                </a>
              </p>
            </div>
          </div>
          <a
            href={phoneHref}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-sm border border-gold-border px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface-2 sm:self-center"
          >
            Call Now
          </a>
        </div>
      </div>
    </section>
  )
}
