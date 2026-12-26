"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

const links = [
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
]

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <nav className="nav" aria-label="Main">
      {links.map(([name, href]) => (
        <a key={href} href={href}>{name}</a>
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
  )
}
