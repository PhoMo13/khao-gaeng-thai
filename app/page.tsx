import { AboutStrip } from '@/components/AboutStrip'
import { HeroSection } from '@/components/HeroSection'

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <HeroSection />
      <AboutStrip />
    </main>
  )
}
