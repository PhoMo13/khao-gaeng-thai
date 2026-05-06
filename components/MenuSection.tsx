'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { MENU } from '@/lib/constants'

const DRINKS_CATEGORY_NAME = 'Cha Thai Drinks'

const DRINK_GROUPS: readonly { readonly heading: string; readonly items: readonly string[] }[] =
  [
    {
      heading: 'Brown Sugar — Reg £4.80 / Large £5.80',
      items: [
        'Fresh Milk Brown Sugar Pearl',
        'Thai Milk Tea Brown Sugar Pearl',
        'Thai Green Milk Tea Brown Sugar Pearl',
        'Taro Milk Brown Sugar Pearl',
        'Assam Milk Tea Brown Sugar Pearl',
      ],
    },
    {
      heading: 'Thai Tea & Coffee — Reg £4.00 / Large £5.00',
      items: [
        'Thai Milk Tea',
        'Thai Green Milk Tea',
        'Thai Iced Coffee',
        'Thai Pink Milk',
        'Taro Milk',
        'Chocolate Milk',
        'Assam Milk Tea',
      ],
    },
    {
      heading: 'Fruit Tea — Reg £4.00 / Large £5.00',
      items: [
        'Peach Green Tea',
        'Passion Fruit Green Tea',
        'Mango Green Tea',
        'Strawberry Green Tea',
        'Lemon Black Tea',
      ],
    },
    {
      heading: 'Frappe — Reg £4.50 / Large £5.50',
      items: [
        'Thai Milk Tea Frappe',
        'Thai Green Milk Tea Frappe',
        'Thai Coffee Frappe',
        'Thai Pink Milk Frappe',
        'Taro Milk Frappe',
        'Passion Fruit Green Tea Frappe',
        'Mango Green Tea Frappe',
        'Peach Green Tea Frappe',
        'Chocolate Milk Frappe',
      ],
    },
    {
      heading: 'Toppings — 50p each',
      items: [
        'Tapioca Pearl',
        'Coconut Jelly',
        'Mango Popping',
        'Passion Fruit Popping',
      ],
    },
  ]

function slugifyCategory(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function MenuSection() {
  const drinksSlug = slugifyCategory(DRINKS_CATEGORY_NAME)
  const categories = useMemo(() => {
    const food = MENU.map((block) => ({
      id: slugifyCategory(block.category),
      label: block.category,
    }))
    return [...food, { id: drinksSlug, label: DRINKS_CATEGORY_NAME }]
  }, [drinksSlug, MENU])

  const [activeCategory, setActiveCategory] = useState(categories[0]?.id ?? '')
  const isScrollingFromClick = useRef(false)

  const handleScroll = useCallback(() => {
    if (isScrollingFromClick.current) return

    const sections = categories
      .map((cat) => document.getElementById(cat.id))
      .filter((node): node is HTMLElement => node !== null)

    let currentActive = sections[0]?.id

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect()
      if (rect.top <= 150) {
        currentActive = section.id
      }
    })

    setActiveCategory(currentActive ?? '')
  }, [categories])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  const scrollToCategory = useCallback((id: string) => {
    isScrollingFromClick.current = true
    setActiveCategory(id)

    const el = document.getElementById(id)
    if (el) {
      const offset = 140
      const top = el.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top, behavior: 'smooth' })
    }

    window.setTimeout(() => {
      isScrollingFromClick.current = false
    }, 1000)
  }, [])

  return (
    <section
      id="menu"
      className="scroll-mt-20 bg-background py-16 px-6 md:scroll-mt-24 md:py-24 md:px-8"
      aria-labelledby="menu-heading"
    >
      <div className="mx-auto max-w-[1100px]">
        <header className="mb-10 md:mb-12">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 shrink-0 bg-primary md:w-12" aria-hidden />
            <p className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-primary sm:text-[0.8rem]">
              What We Serve
            </p>
          </div>
          <h2
            id="menu-heading"
            className="font-display font-light leading-[1.05] tracking-tight text-[clamp(2.5rem,5vw,4rem)] text-[#f5f5f5]"
          >
            The <span className="italic text-primary">Menu</span>
          </h2>
          <p className="mt-4 max-w-xl text-[0.85rem] leading-relaxed text-muted">
            Everything cooked fresh to order. Ask us about allergens or spice levels.
          </p>
        </header>

        <nav
          aria-label="Menu categories"
          className="scrollbar-hide sticky top-14 z-30 -mx-2 mb-12 w-full snap-x snap-mandatory overflow-x-auto bg-background/95 py-2 pl-2 pr-8 backdrop-blur-md md:top-16 md:mx-0 md:px-0 md:pr-8 md:snap-none"
        >
          <div className="flex w-max min-w-full flex-nowrap justify-start gap-2 md:w-full md:flex-wrap md:justify-center md:gap-3">
            {categories.map(({ id, label }) => {
              const isActive = activeCategory === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => scrollToCategory(id)}
                  className={`shrink-0 snap-start rounded-full border px-4 py-2 text-center text-sm font-medium transition-colors md:snap-none md:text-[0.85rem] ${
                    isActive
                      ? 'border-primary bg-primary text-background'
                      : 'border-primary bg-surface text-muted hover:border-primary hover:text-foreground'
                  }`}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </nav>

        <div className="flex flex-col gap-12">
          {MENU.map((block) => {
            const id = slugifyCategory(block.category)
            return (
              <section
                key={block.category}
                id={id}
                className="scroll-mt-36 md:scroll-mt-40"
                aria-labelledby={`heading-${id}`}
              >
                <h3
                  id={`heading-${id}`}
                  className="font-display border-b border-primary pb-3 text-[1.8rem] font-normal leading-tight text-[#f5f5f5]"
                >
                  {block.category}
                </h3>
                <ul className="mt-0 list-none p-0">
                  {block.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex flex-row items-start justify-between gap-4 border-b border-[rgba(232,184,75,0.1)] py-4"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-[0.95rem] font-medium leading-snug text-[#f5f5f5]">
                          {item.name}
                        </p>
                        {item.subtitle.trim() ? (
                          <span className="mt-0.5 block text-[0.8rem] italic text-primary">
                            {item.subtitle}
                          </span>
                        ) : null}
                        <p className="mt-[0.2rem] text-[0.78rem] leading-relaxed text-[#888888]">
                          {item.description}
                        </p>
                      </div>
                      <p className="shrink-0 pt-0.5 font-display text-[1.1rem] text-primary">
                        {item.price}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            )
          })}

          <section
            id={drinksSlug}
            className="scroll-mt-36 md:scroll-mt-40"
            aria-labelledby={`heading-${drinksSlug}`}
          >
            <h3
              id={`heading-${drinksSlug}`}
              className="font-display border-b border-primary pb-3 text-[1.8rem] font-normal leading-tight text-[#f5f5f5]"
            >
              {DRINKS_CATEGORY_NAME}
            </h3>
            <p className="mt-3 text-[0.78rem] text-muted">
              Regular / Large where applicable
            </p>

            <div className="mt-8 flex flex-col gap-10">
              {DRINK_GROUPS.map((group) => (
                <div key={group.heading}>
                  <h4 className="font-display text-[1.05rem] font-normal text-[#f5f5f5]">
                    {group.heading}
                  </h4>
                  <ul className="mt-4 list-none p-0">
                    {group.items.map((line) => (
                      <li
                        key={line}
                        className="border-b border-[rgba(232,184,75,0.1)] py-4"
                      >
                        <p className="text-[0.95rem] font-medium leading-snug text-[#f5f5f5]">
                          {line}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  )
}
