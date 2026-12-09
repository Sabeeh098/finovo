import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Mail, Menu, Phone, X } from 'lucide-react'
import { APPS_PATH, POS_PATH } from '../routes'

const navItems = [
  { label: 'Services', href: '#services' },
  { label: 'POS software', href: POS_PATH, page: true },
  { label: 'Mobile apps', href: APPS_PATH, page: true },
  { label: 'Industries', href: '#industries' },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

const tel = (value) => `tel:${value.replace(/[^+0-9]/g, '')}`

export default function Navbar({ header, onHome = true }) {
  // section links scroll on the home page and navigate to it from other pages
  const link = (item) => (item.page || onHome ? item.href : `/${item.href}`)

  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const go = (event, href) => {
    setIsOpen(false)
    document.body.style.overflow = ''
    if (!href.startsWith('#')) return
    const target = document.querySelector(href)
    if (!target) return
    event.preventDefault()
    target.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility strip, edited from #admin */}
      <div className={`hidden bg-brand-deep text-brand-paper/70 lg:block ${isScrolled ? 'lg:hidden' : ''}`}>
        <div className="container-custom flex h-8 items-center justify-between text-[13px]">
          <div className="flex items-center gap-6">
            <a href={`mailto:${header.email}`} className="focus-ring flex items-center gap-2 rounded transition-colors duration-150 hover:text-brand-green">
              <Mail size={14} strokeWidth={1.5} />
              {header.email}
            </a>
            <a href={tel(header.primaryPhone)} className="focus-ring flex items-center gap-2 rounded tabular-nums transition-colors duration-150 hover:text-brand-green">
              <Phone size={14} strokeWidth={1.5} />
              {header.primaryPhone}
            </a>
            <a href={tel(header.secondaryPhone)} className="focus-ring hidden items-center gap-2 rounded tabular-nums transition-colors duration-150 hover:text-brand-green xl:flex">
              <Phone size={14} strokeWidth={1.5} />
              {header.secondaryPhone}
            </a>
          </div>
          <div className="flex items-center gap-4 text-brand-paper/50">
            <span>{header.regions}</span>
            <a href="#admin" className="focus-ring rounded transition-colors duration-150 hover:text-brand-green">Admin</a>
          </div>
        </div>
      </div>

      <nav
        aria-label="Primary navigation"
        className={`border-b bg-brand-paper transition-colors duration-200 ${
          isScrolled || isOpen ? 'border-brand-navy' : 'border-transparent'
        }`}
      >
        <div className="container-custom flex h-[72px] items-center justify-between gap-6">
          <a href={onHome ? '#hero' : '/'} onClick={(event) => go(event, onHome ? '#hero' : '/')} className="focus-ring flex shrink-0 items-center rounded-md" aria-label="FINOVA home">
            <img src="/logo.png" alt="FINOVA Financial Innovation" className="h-11 w-auto object-contain mix-blend-multiply" />
          </a>

          <div className="hidden items-center gap-7 xl:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={link(item)}
                onClick={(event) => go(event, link(item))}
                className="focus-ring whitespace-nowrap rounded type-wide text-[12px] text-brand-navy transition-colors duration-150 hover:text-brand-greenInk"
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            onClick={(event) => go(event, '#contact')}
            className="focus-ring type-wide hidden h-10 items-center bg-brand-navy px-5 text-[11px] text-brand-paper transition-colors duration-150 hover:bg-brand-blue xl:inline-flex"
          >
            Book a consultation
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((value) => !value)}
            className="focus-ring grid h-10 w-10 shrink-0 place-items-center border-2 border-brand-navy text-brand-navy transition-colors duration-150 hover:bg-brand-bone xl:hidden"
            aria-expanded={isOpen}
            aria-label="Toggle navigation"
          >
            {isOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100dvh-72px)] overflow-y-auto border-b border-brand-navy bg-brand-paper xl:hidden"
          >
            <div className="container-custom flex flex-col py-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={link(item)}
                  onClick={(event) => go(event, link(item))}
                  className="focus-ring type-poster flex h-16 items-center border-b border-brand-navy/15 text-[40px] text-brand-navy"
                >
                  {item.label}
                </a>
              ))}

              <div className="mt-6 flex flex-col gap-3 text-[15px] text-ink-soft">
                <a href={`mailto:${header.email}`} className="focus-ring flex items-center gap-3 break-all rounded">
                  <Mail size={16} strokeWidth={1.5} className="shrink-0 text-ink-muted" />
                  {header.email}
                </a>
                <a href={tel(header.primaryPhone)} className="focus-ring flex items-center gap-3 rounded tabular-nums">
                  <Phone size={16} strokeWidth={1.5} className="text-ink-muted" />
                  {header.primaryPhone}
                </a>
                <a href={tel(header.secondaryPhone)} className="focus-ring flex items-center gap-3 rounded tabular-nums">
                  <Phone size={16} strokeWidth={1.5} className="text-ink-muted" />
                  {header.secondaryPhone}
                </a>
                <div className="flex items-center justify-between pt-1 text-sm text-ink-muted">
                  <span>{header.regions}</span>
                  <a href="#admin" className="focus-ring rounded">Admin</a>
                </div>
              </div>

              <a href="#contact" onClick={(event) => go(event, '#contact')} className="focus-ring btn-block mt-6 w-full">
                Book a consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
