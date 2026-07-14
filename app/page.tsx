import { Header } from '@/components/site/header'
import { Hero } from '@/components/site/hero'
import { Highlights } from '@/components/site/highlights'
import { About } from '@/components/site/about'
import { Courses } from '@/components/site/courses'
import { Services } from '@/components/site/services'
import { LivePads } from '@/components/site/live-pads'
import { AudioTech } from '@/components/site/audio-tech'
import { Contact } from '@/components/site/contact'
import { Footer } from '@/components/site/footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Highlights />
        <About />
        <Courses />
        <Services />
        <LivePads />
        <AudioTech />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
