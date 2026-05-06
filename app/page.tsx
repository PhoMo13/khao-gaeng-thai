import { AboutStrip } from '@/components/AboutStrip'
import { FindUs } from '@/components/FindUs'
import { HeroSection } from '@/components/HeroSection'
import { MenuSection } from '@/components/MenuSection'
import { OrderSection } from '@/components/OrderSection'

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <HeroSection />
      <AboutStrip />
      <MenuSection />
      <OrderSection />
      <FindUs />
    </main>
  )
}
