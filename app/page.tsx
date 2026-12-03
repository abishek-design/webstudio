import { IntroGate } from "@/components/site/intro-gate"
import { Contact } from "@/components/site/contact"
import { Footer } from "@/components/site/footer"
import { Hero } from "@/components/site/hero"
import { Navbar } from "@/components/site/navbar"
import { Portfolio } from "@/components/site/portfolio"
import { Services } from "@/components/site/services"

export default function Page() {
  return (
    <>
      <IntroGate />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
