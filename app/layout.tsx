import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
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
    default:
      'Khao Gaeng Thai | Authentic Thai Street Food — Leeds Kirkgate Market',
    template: '%s | Khao Gaeng Thai',
  },
  description:
    'Authentic Thai street food cooked fresh to order at Leeds Kirkgate Market. Order on Uber Eats or Deliveroo. Unit 1, 1904 Hall, George Street, Leeds LS2 7HY.',
  keywords: [
    'Thai food Leeds',
    'Thai street food Leeds',
    'Khao Gaeng Thai Leeds',
    'Leeds Kirkgate Market food',
    'Thai takeaway Leeds',
    'best Thai food Leeds',
    'pad thai Leeds',
    'Thai curry Leeds',
    'Leeds market food stall',
    'authentic Thai Leeds',
  ],
  openGraph: {
    title: 'Khao Gaeng Thai | Thai Street Food Leeds',
    description:
      'Authentic Bangkok street food cooked fresh to order. Leeds Kirkgate Market, Unit 1.',
    type: 'website',
    locale: 'en_GB',
    siteName: 'Khao Gaeng Thai',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Khao Gaeng Thai | Thai Street Food Leeds',
    description:
      'Authentic Bangkok street food cooked fresh to order. Leeds Kirkgate Market.',
  },
  robots: {
    index: true,
    follow: true,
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Restaurant',
              name: 'Khao Gaeng Thai',
              image: '/images/logo.jpg',
              telephone: '01133451750',
              email: 'khoagaengthai@gmail.com',
              address: {
                '@type': 'PostalAddress',
                streetAddress:
                  'Unit 1, 1904 Hall, Leeds Kirkgate Market, George Street',
                addressLocality: 'Leeds',
                addressRegion: 'West Yorkshire',
                postalCode: 'LS2 7HY',
                addressCountry: 'GB',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: 53.7974,
                longitude: -1.5394,
              },
              url: 'https://www.khaogaengthai.co.uk',
              servesCuisine: 'Thai',
              priceRange: '£',
              currenciesAccepted: 'GBP',
              paymentAccepted: 'Cash, Credit Card',
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: [
                    'Monday',
                    'Tuesday',
                    'Wednesday',
                    'Thursday',
                    'Friday',
                    'Saturday',
                  ],
                  opens: '10:00',
                  closes: '17:00',
                },
              ],
              hasMenu: 'https://www.khaogaengthai.co.uk/#menu',
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.7',
                reviewCount: '400',
              },
            }),
          }}
        />
        <div className="pt-[72px]">{children}</div>
        <Footer />
      </body>
    </html>
  )
}
