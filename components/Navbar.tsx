"use client"

import { useEffect, useState } from "react"
import { motion, useScroll } from "framer-motion"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

const links = [
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Skills", "skills"],
  ["Contact", "contact"],
]

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme()
  const { scrollYProgress } = useScroll()
  const [active, setActive] = useState("")

  useEffect(() => {
    // The section crossing the middle of the screen is the current one.
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id)
        else setActive((id) => (id === e.target.id ? "" : id))
      }),
      { rootMargin: "-50% 0px -50% 0px" },
    )
    links.forEach(([, id]) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      <nav className="nav" aria-label="Main">
        {links.map(([name, id]) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>{name}</a>
        ))}
        <button
          type="button"
          aria-label="Switch between light and dark"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        >
          <Sun className="hidden dark:block" size={17} />
          <Moon className="dark:hidden" size={17} />
        </button>
      </nav>
    </>
  )
}
