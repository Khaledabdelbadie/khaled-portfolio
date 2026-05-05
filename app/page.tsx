import Hero from "@/components/Hero"
import Stats from "@/components/Stats"
import WhatIDo from "@/components/WhatIDo"
import Projects from "@/components/Projects"
import CTA from "@/components/CTA"
import ContactForm from "@/components/ContactForm"

export default function Home() {
  return (
    <main>
      <Hero />
      <Stats />
      <WhatIDo />
      <Projects />
      <CTA />
      <ContactForm />
    </main>
  )
}