'use client'

import { useCallback, useMemo, useRef } from 'react'
import { MENU } from '@/lib/constants'

const DRINKS_CATEGORY_NAME = 'Cha Thai Drinks'

const DRINK_GROUPS: readonly {
  readonly title: string
  readonly items: readonly { readonly name: string; readonly price: string }[]
}[] = [
  {
    title: 'Brown Sugar',
    items: [
      { name: 'Fresh Milk Brown Sugar Pearl', price: '£4.80 / £5.80' },
      { name: 'Thai Milk Tea Brown Sugar Pearl', price: '£4.80 / £5.80' },
      { name: 'Thai Green Milk Tea Brown Sugar Pearl', price: '£4.80 / £5.80' },
      { name: 'Taro Milk Brown Sugar Pearl', price: '£4.80 / £5.80' },
      { name: 'Assam Milk Tea Brown Sugar Pearl', price: '£4.80 / £5.80' },
    ],
  },
  {
    title: 'Thai Tea & Coffee',
    items: [
      { name: 'Thai Milk Tea', price: '£4.00 / £5.00' },
      { name: 'Thai Green Milk Tea', price: '£4.00 / £5.00' },
      { name: 'Thai Iced Coffee', price: '£4.00 / £5.00' },
      { name: 'Thai Pink Milk', price: '£4.00 / £5.00' },
      { name: 'Taro Milk', price: '£4.00 / £5.00' },
      { name: 'Chocolate Milk', price: '£4.00 / £5.00' },
      { name: 'Assam Milk Tea', price: '£4.00 / £5.00' },
    ],
  },
  {
    title: 'Fruit Tea',
    items: [
      { name: 'Peach Green Tea', price: '£4.00 / £5.00' },
      { name: 'Passion Fruit Green Tea', price: '£4.00 / £5.00' },
      { name: 'Mango Green Tea', price: '£4.00 / £5.00' },
      { name: 'Strawberry Green Tea', price: '£4.00 / £5.00' },
      { name: 'Lemon Black Tea', price: '£4.00 / £5.00' },
    ],
  },
  {
    title: 'Frappe',
    items: [
      { name: 'Thai Milk Tea Frappe', price: '£4.50 / £5.50' },
      { name: 'Thai Green Milk Tea Frappe', price: '£4.50 / £5.50' },
      { name: 'Thai Coffee Frappe', price: '£4.50 / £5.50' },
      { name: 'Thai Pink Milk Frappe', price: '£4.50 / £5.50' },
      { name: 'Taro Milk Frappe', price: '£4.50 / £5.50' },
      { name: 'Passion Fruit Green Tea Frappe', price: '£4.50 / £5.50' },
      { name: 'Mango Green Tea Frappe', price: '£4.50 / £5.50' },
      { name: 'Peach Green Tea Frappe', price: '£4.50 / £5.50' },
      { name: 'Chocolate Milk Frappe', price: '£4.50 / £5.50' },
    ],
  },
  {
    title: 'Toppings',
    items: [
      { name: 'Tapioca Pearl', price: '50p' },
      { name: 'Coconut Jelly', price: '50p' },
      { name: 'Mango Popping', price: '50p' },
      { name: 'Passion Fruit Popping', price: '50p' },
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
  }, [drinksSlug])

  const categoryButtonRefs = useRef<(HTMLButtonElement | null)[]>([])

  const scrollToCategory = useCallback(
    (id: string) => {
      const el = document.getElementById(id)
      if (!el) return
      const offset = 172
      const top = el.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top, behavior: 'smooth' })

      categoryButtonRefs.current.forEach((btn, index) => {
        if (!btn) return
        const catId = categories[index]?.id
        if (catId === id) btn.classList.add('selected')
        else btn.classList.remove('selected')
      })
    },
    [categories]
  )

  return (
    <>
      <style>{`
        button.menu-category-pill.selected {
          background-color: #e8b84b;
          color: #0f0f0f;
          border-color: #e8b84b;
        }
      `}</style>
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
        </div>

        <div
          role="navigation"
          aria-label="Menu categories"
          className="sticky top-[80px] z-40 w-full bg-[#0f0f0f] border-b border-[rgba(232,184,75,0.15)] py-3 px-4 overflow-x-auto"
        >
          <div className="mx-auto flex max-w-[1100px] min-w-0 flex-nowrap gap-2 md:flex-wrap md:justify-center md:gap-3">
            {categories.map(({ id, label }, index) => (
              <button
                key={id}
                ref={(node) => {
                  categoryButtonRefs.current[index] = node
                }}
                type="button"
                onClick={() => scrollToCategory(id)}
                className="menu-category-pill inline-flex min-h-[44px] shrink-0 snap-start items-center justify-center rounded-full border border-primary bg-surface px-4 py-2 text-center text-sm font-medium text-muted transition-colors hover:border-primary hover:text-foreground md:snap-none md:text-[0.85rem]"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-[1100px]">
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
                      <p className="shrink-0 pt-0.5 font-body text-base font-semibold text-primary">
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
                <div key={group.title}>
                  <h4 className="mt-6 mb-2 font-body text-[#e8b84b] text-base font-semibold">
                    {group.title}
                  </h4>
                  <ul className="mt-4 list-none p-0">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex flex-row items-start justify-between gap-4 border-b border-[rgba(232,184,75,0.1)] py-4"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-[0.95rem] font-medium leading-snug text-[#f5f5f5]">
                            {item.name}
                          </p>
                        </div>
                        <p className="shrink-0 pt-0.5 font-body text-base font-semibold text-primary">
                          {item.price}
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
    </>
  )
}
