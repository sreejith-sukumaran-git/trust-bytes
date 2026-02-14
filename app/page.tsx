import Header from '@/components/layout/header'
import Hero from '@/components/sections/hero'
import About from '@/components/sections/about'
import Services from '@/components/sections/services'
import Benefits from '@/components/sections/benefits'
import Security from '@/components/sections/security'
import Contact from '@/components/sections/contact'
import Footer from '@/components/sections/footer'

export default function Home() {
  return (
    <>
      <Header />
      <main className="relative overflow-hidden">
        <Hero />
        <About />
        <Services />
        <Security />
        <Benefits />
        <Contact />
        <Footer />
      </main>
    </>
  )
}
