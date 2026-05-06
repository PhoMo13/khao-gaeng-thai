import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { RESTAURANT } from '@/lib/constants'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: `${RESTAURANT.name} — ${RESTAURANT.tagline}`,
    template: `%s — ${RESTAURANT.name}`,
  },
  description:
    'Authentic Thai street food at Leeds Kirkgate Market. Rice boxes, curries, noodles and snacks made fresh. Order for delivery or visit us Monday to Saturday.',
  openGraph: {
    title: `${RESTAURANT.name} — ${RESTAURANT.tagline}`,
    description:
      'Authentic Thai street food at Leeds Kirkgate Market. Rice boxes, curries, noodles and snacks made fresh.',
    locale: 'en_GB',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en-GB"
      className={`${cormorant.variable} ${dmSans.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
