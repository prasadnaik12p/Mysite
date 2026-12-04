import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import {
  EASE_MECHANICAL,
  TachometerProgress,
  scrollToSection,
} from './MotionPrimitives'

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ theme, onToggleTheme }) {
  const [activeId, setActiveId] = useState('hero')
  const [hoveredId, setHoveredId] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = ['hero', ...NAV_ITEMS.map((item) => item.id)]
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleNavClick = (id) => {
    setMobileOpen(false)
    scrollToSection(id)
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-canvas/90 backdrop-blur-md border-b border-hairline'
          : 'bg-canvas/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        {/* Brand mark */}
        <button
          type="button"
          onClick={() => handleNavClick('hero')}
          className="group flex items-center gap-2.5 text-left cursor-pointer focus:outline-none"
        >
          <span
            className="font-mono text-lg font-bold leading-none text-heritage-red transition-colors group-hover:text-tach-amber"
            aria-hidden="true"
          >
            &lt;&thinsp;/&thinsp;&gt;
          </span>
          <span className="font-display font-bold tracking-tight text-base text-charcoal">
            Prasad
          </span>
        </button>

        {/* Desktop navigation */}
        <nav
          className="hidden md:flex items-center gap-1"
          onMouseLeave={() => setHoveredId(null)}
          aria-label="Primary"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id
            const isHighlighted = hoveredId ? hoveredId === item.id : isActive

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                onMouseEnter={() => setHoveredId(item.id)}
                className={`relative px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                  isActive ? 'text-charcoal' : 'text-graphite hover:text-charcoal'
                }`}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-full bg-subtle/90 border border-hairline -z-10"
                  />
                )}
                {item.label}
              </button>
            )
          })}
        </nav>

        {/* Right actions: gauge + CTA + mobile trigger */}
        <div className="flex items-center gap-3">
          <TachometerProgress className="hidden sm:flex" />

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface text-charcoal transition-colors hover:border-heritage-red"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href="/Prasad.pdf"
            download="Prasad.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium bg-charcoal text-canvas px-3.5 py-2 rounded-full hover:bg-heritage-red transition-colors duration-200"
          >
            <span>Download Resume</span>
            <Download className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg border border-hairline bg-surface text-charcoal cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE_MECHANICAL }}
            className="md:hidden overflow-hidden border-t border-hairline bg-canvas"
          >
            <div className="px-5 py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-medium text-left cursor-pointer ${
                      isActive
                        ? 'bg-subtle text-charcoal'
                        : 'text-graphite hover:bg-subtle/50'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] text-steel">
                      0{idx + 1}
                    </span>
                  </button>
                )
              })}
              <a
                href="/Prasad.pdf"
                download="Prasad.pdf"
                className="mt-2 inline-flex items-center justify-center gap-1.5 text-sm font-medium bg-charcoal text-canvas px-4 py-2.5 rounded-lg"
              >
                <span>Download Resume</span>
                <Download className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
