import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { Mail, Menu, Phone, X } from 'lucide-react'

const navItems = [
  { label: 'Home', href: '#hero' },
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ header }) {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const { scrollY, scrollYProgress } = useScroll()
  // page-read indicator: spring-smoothed so it glides instead of tracking wheel jitter
  const readProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })

  const updateActiveSection = (scrolled) => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean)
      .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)

    if (!sections.length) return

    const navOffset = (scrolled ? 68 : 116) + 24
    let current = sections[0].id

    for (const section of sections) {
      if (section.getBoundingClientRect().top - navOffset <= 0) {
        current = section.id
      }
    }

    setActiveSection(current)
  }

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const scrolled = latest > 12
    setIsScrolled(scrolled)
    updateActiveSection(scrolled)
  })

  useEffect(() => {
    updateActiveSection(scrollY.get() > 12)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const scrollTo = (href) => {
    setIsOpen(false)
    document.body.style.overflow = ''
    setTimeout(() => {
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility strip */}
      <div
        className={`hidden overflow-hidden bg-navy-950 text-cream-50 transition-all duration-300 lg:block ${
          isScrolled ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100'
        }`}
      >
        <div className="container-custom flex h-9 items-center justify-between text-xs font-semibold tracking-wide">
          <div className="flex items-center gap-6">
            <a href={`mailto:${header.email}`} className="focus-ring flex items-center gap-2 rounded text-navy-200 transition hover:text-gold-300">
              <Mail size={13} strokeWidth={2.25} />
              {header.email}
            </a>
            <a href={`tel:${header.primaryPhone.replace(/[^+0-9]/g, '')}`} className="focus-ring flex items-center gap-2 rounded text-navy-200 transition hover:text-gold-300">
              <Phone size={13} strokeWidth={2.25} />
              {header.primaryPhone}
            </a>
            <a href={`tel:${header.secondaryPhone.replace(/[^+0-9]/g, '')}`} className="focus-ring hidden items-center gap-2 rounded text-navy-200 transition hover:text-gold-300 xl:flex">
              <Phone size={13} strokeWidth={2.25} />
              {header.secondaryPhone}
            </a>
          </div>
          <div className="flex items-center gap-4 text-navy-300">
            <span>{header.regions}</span>
            <a href="#admin" className="focus-ring rounded hover:text-gold-300">Admin</a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <motion.nav
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Primary navigation"
        className={`border-b bg-cream-50 transition-all duration-300 ${
          isScrolled ? 'border-navy-100 shadow-[0_10px_30px_rgba(12,19,36,0.08)]' : 'border-transparent'
        }`}
      >
        <div className="container-custom flex items-center justify-between gap-4 transition-all duration-300" style={{ height: isScrolled ? '4.25rem' : '5rem' }}>
          <a
            href="#hero"
            onClick={(event) => {
              event.preventDefault()
              scrollTo('#hero')
            }}
            className="focus-ring flex shrink-0 items-center rounded-lg"
            aria-label="FINOVA home"
          >
            <img src="/logo.png" alt="FINOVA Financial Innovation" className="h-14 w-auto object-contain" />
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1)

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(event) => {
                    event.preventDefault()
                    scrollTo(item.href)
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`focus-ring relative whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition duration-200 ${
                    isActive ? 'text-navy-950' : 'text-navy-500 hover:text-navy-950'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-4 -bottom-0.5 h-px bg-gold-500 transition-opacity duration-300 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              )
            })}
          </div>

          <div className="hidden shrink-0 items-center lg:flex">
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault()
                scrollTo('#contact')
              }}
              className="focus-ring whitespace-nowrap rounded-full bg-navy-950 px-5 py-2.5 text-sm font-bold text-cream-50 transition duration-200 hover:-translate-y-0.5 hover:bg-gold-600 active:scale-[0.98]"
            >
              Book a consultation
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((value) => !value)}
            className="focus-ring grid h-10 w-10 shrink-0 place-items-center rounded-full border border-navy-100 bg-white text-navy-950 shadow-soft transition duration-200 active:scale-[0.98] lg:hidden"
            aria-expanded={isOpen}
            aria-label="Toggle navigation"
          >
            {isOpen ? <X size={18} strokeWidth={2.25} /> : <Menu size={18} strokeWidth={2.25} />}
          </button>
        </div>
      </motion.nav>

      <motion.div
        style={{ scaleX: readProgress }}
        className="h-[2px] origin-left bg-gold-500"
        aria-hidden="true"
      />

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-navy-100 bg-cream-50 shadow-lift lg:hidden"
          >
            <div className="container-custom flex flex-col gap-1 py-3">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.slice(1)

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(event) => {
                      event.preventDefault()
                      scrollTo(item.href)
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`focus-ring flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition duration-200 ${
                      isActive ? 'bg-white text-navy-950 shadow-soft' : 'text-navy-700 hover:bg-white/80 hover:text-navy-950'
                    }`}
                  >
                    {item.label}
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />}
                  </a>
                )
              })}

              <div className="mt-2 flex flex-col gap-2 border-t border-navy-100 pt-3">
                <div className="flex items-center justify-between px-4 text-sm text-navy-600">
                  <span>{header.regions}</span>
                  <a href="#admin" className="focus-ring rounded font-semibold">Admin</a>
                </div>
                <a href={`mailto:${header.email}`} className="focus-ring flex items-center gap-2 break-all rounded px-4 py-1 text-sm font-semibold text-navy-600">
                  <Mail size={14} strokeWidth={2.25} className="shrink-0" />
                  {header.email}
                </a>
                <a href={`tel:${header.primaryPhone.replace(/[^+0-9]/g, '')}`} className="focus-ring flex items-center gap-2 rounded px-4 py-1 text-sm font-semibold text-navy-600">
                  <Phone size={14} strokeWidth={2.25} />
                  {header.primaryPhone}
                </a>
                <a href={`tel:${header.secondaryPhone.replace(/[^+0-9]/g, '')}`} className="focus-ring flex items-center gap-2 rounded px-4 py-1 text-sm font-semibold text-navy-600">
                  <Phone size={14} strokeWidth={2.25} />
                  {header.secondaryPhone}
                </a>
              </div>

              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault()
                  scrollTo('#contact')
                }}
                className="focus-ring mt-2 flex items-center justify-center rounded-xl bg-navy-950 px-4 py-3 text-sm font-bold text-cream-50 transition duration-200 hover:bg-gold-600 active:scale-[0.98]"
              >
                Book a consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
