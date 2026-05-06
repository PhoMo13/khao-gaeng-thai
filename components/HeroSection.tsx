import Image from 'next/image'
import { RESTAURANT } from '@/lib/constants'

const eyebrowFromAddress = (() => {
  const parts = RESTAURANT.address.split(', ')
  if (parts.length >= 3) {
    const market = parts[parts.length - 1]
    const locationPart = parts.slice(0, -1).join(', ')
    return `${market} · ${locationPart}`
  }
  return RESTAURANT.address
})()

export function HeroSection() {
  return (
    <>
      <style>{`
        .hero-root .hero-fade-up {
          opacity: 0;
          animation: hero-fade-up 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .hero-root .hero-delay-1 { animation-delay: 80ms; }
        .hero-root .hero-delay-2 { animation-delay: 160ms; }
        .hero-root .hero-delay-3 { animation-delay: 260ms; }
        .hero-root .hero-delay-4 { animation-delay: 360ms; }
        .hero-root .hero-delay-5 { animation-delay: 460ms; }
        .hero-root .hero-delay-6 { animation-delay: 560ms; }
        .hero-root .hero-delay-7 { animation-delay: 660ms; }

        @keyframes hero-fade-up {
          from {
            opacity: 0;
            transform: translateY(1.35rem);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes hero-scroll-line {
          0%, 100% {
            transform: scaleY(0.35);
            opacity: 0.35;
          }
          50% {
            transform: scaleY(1);
            opacity: 1;
          }
        }

        .hero-root .hero-scroll-line-inner {
          transform-origin: top center;
          animation: hero-scroll-line 2.4s ease-in-out infinite;
        }
      `}</style>

      <section
        className="hero-root relative isolate min-h-[100svh] w-full overflow-hidden"
        aria-labelledby="hero-heading"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/selection_of_food.jpg"
            alt="Selection of authentic Thai dishes at Khao Gaeng Thai, Leeds Kirkgate Market"
            fill
            priority={true}
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center' }}
          />
        </div>
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              'linear-gradient(to top, rgba(15,15,15,0.95) 0%, rgba(15,15,15,0.6) 50%, rgba(15,15,15,0.25) 100%)',
          }}
          aria-hidden
        />

        <p
          className="pointer-events-none absolute right-0 top-0 z-[2] select-none font-display text-[clamp(3.5rem,18vw,14rem)] font-light leading-none text-foreground opacity-[0.04]"
          aria-hidden
        >
          ข้าวแกง
        </p>

        <div className="relative z-[2] flex min-h-[100svh] flex-col justify-end px-4 pb-14 pt-28 sm:px-6 sm:pb-16 md:px-10 lg:px-14">
          <div className="max-w-[700px]">
            <div className="hero-fade-up hero-delay-1 mb-6 flex items-center gap-3">
              <span
                className="h-px w-10 shrink-0 bg-primary sm:w-12"
                aria-hidden
              />
              <p className="text-[0.75rem] font-medium uppercase tracking-[0.12em] text-primary sm:text-[0.8rem]">
                {eyebrowFromAddress}
              </p>
            </div>

            <h1
              id="hero-heading"
              className="hero-fade-up hero-delay-2 font-display font-light leading-[0.95] tracking-tight text-[clamp(3.5rem,8vw,7rem)] text-[#f5f5f5]"
            >
              <span className="block">Bangkok Street Food.</span>
              <span className="block">Leeds Market.</span>
            </h1>

            <p className="hero-fade-up hero-delay-3 mt-6 max-w-[420px] text-[0.9rem] leading-relaxed text-muted">
              Authentic Thai street food cooked fresh to order. The taste of
              Bangkok, in the heart of Leeds since 2015.
            </p>

            <div className="hero-fade-up hero-delay-4 mt-9 flex flex-wrap gap-3">
              <a
                href={RESTAURANT.uberEats}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
              >
                Order on Uber Eats
              </a>
              <a
                href={RESTAURANT.deliveroo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-primary bg-transparent px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary/10"
              >
                Order on Deliveroo
              </a>
            </div>

            <div className="hero-fade-up hero-delay-5 mt-8 flex flex-wrap gap-2">
              <a
                href={RESTAURANT.uberEats}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-full border border-primary bg-surface px-3 py-1.5 text-[0.72rem] font-medium text-foreground/90 transition-opacity hover:opacity-90"
              >
                ⭐ {RESTAURANT.ratings.uberEats} on Uber Eats
              </a>
              <a
                href={RESTAURANT.tripadvisor}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-full border border-primary bg-surface px-3 py-1.5 text-[0.72rem] font-medium text-foreground/90 transition-opacity hover:opacity-90"
              >
                ⭐ {RESTAURANT.ratings.tripadvisor} on TripAdvisor
              </a>
            </div>
          </div>
        </div>

        <div
          className="hero-fade-up hero-delay-7 pointer-events-none absolute bottom-10 right-6 z-[2] flex flex-col items-center gap-3 md:bottom-14 md:right-10"
          aria-hidden
        >
          <span className="text-[0.65rem] font-medium uppercase tracking-[0.28em] text-muted [writing-mode:vertical-rl]">
            Scroll
          </span>
          <div className="hero-scroll-line-inner h-16 w-px rounded-full bg-primary" />
        </div>
      </section>
    </>
  )
}
