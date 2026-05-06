import { AboutStrip } from '@/components/AboutStrip'
import { FindUs } from '@/components/FindUs'
import { HeroSection } from '@/components/HeroSection'
import { MenuSection } from '@/components/MenuSection'
import { OrderSection } from '@/components/OrderSection'
import { PhotoStrip } from '@/components/PhotoStrip'

export default function Home() {
  return (
    <main className="flex min-h-0 w-full max-w-[100vw] flex-1 flex-col overflow-x-hidden">
      <HeroSection />
      <AboutStrip />
      <PhotoStrip />
      <MenuSection />
      <OrderSection />
      <FindUs />
    </main>
  )
}
