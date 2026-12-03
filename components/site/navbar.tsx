"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { ArrowUpRight, Menu, X } from "lucide-react"

const links = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string | null>(null)

  useEffect(() => {
    const sections = links
      .map(({ href }) => document.querySelector<HTMLElement>(href))
      .filter((section): section is HTMLElement => section !== null)
    let frameId = 0

    function updateActiveSection() {
      if (frameId) return

      frameId = window.requestAnimationFrame(() => {
        const activationLine = Math.min(160, Math.max(100, window.innerHeight * 0.25))
        const currentSection = sections.find((section) => {
          const bounds = section.getBoundingClientRect()
          return bounds.top <= activationLine && bounds.bottom > activationLine
        })

        setActiveSection(currentSection?.id ?? null)
        frameId = 0
      })
    }

    updateActiveSection()
    window.addEventListener("scroll", updateActiveSection, { passive: true })
    window.addEventListener("resize", updateActiveSection)

    return () => {
      window.removeEventListener("scroll", updateActiveSection)
      window.removeEventListener("resize", updateActiveSection)
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <Link className="wordmark" href="#top" aria-label="Forma Studio home" onClick={closeMenu}>
          <span className="wordmark-mark" aria-hidden="true">WD</span>
          <span>Web<span className="wordmark-light">studio</span></span>
        </Link>
        <div id="site-navigation-links" className={`nav-links${menuOpen ? " is-open" : ""}`}>
          {links.map((link) => {
            const sectionId = link.href.slice(1)
            const isActive = activeSection === sectionId

            return (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={isActive ? "is-active" : undefined}
                aria-current={isActive ? "location" : undefined}
              >
                {link.label}
              </a>
            )
          })}
        </div>
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let&apos;s talk <ArrowUpRight aria-hidden="true" size={15} /></a>
        <button
          className="nav-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="site-navigation-links"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>
      </nav>
    </header>
  )
}
