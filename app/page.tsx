import { AboutStrip } from '@/components/AboutStrip'
import { HeroSection } from '@/components/HeroSection'
import { MenuSection } from '@/components/MenuSection'

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <HeroSection />
      <AboutStrip />
      <MenuSection />
    </main>
  )
}
