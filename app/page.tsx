import { About } from "@/components/About"
import { Contact } from "@/components/Contact"
import { Experience } from "@/components/Experience"
import { Hero } from "@/components/Hero"
import { Navbar } from "@/components/Navbar"
import { Projects } from "@/components/Projects"
import { Skills } from "@/components/Skills"
import { Smoke } from "@/components/Smoke"
import { SmoothScroll } from "@/components/SmoothScroll"

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Smoke />
      <Navbar />
      <div className="page">
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
      </main>
      <Contact />
      </div>
    </>
  )
}
