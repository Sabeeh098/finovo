const footerLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-navy-100 bg-cream-50">
      <div className="container-custom py-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <img src="/logo.png" alt="FINOVA" className="h-12 w-auto object-contain" />
            <p className="mt-4 max-w-xl text-sm leading-7 text-navy-600">Accounting, audit, tax, and advisory services for businesses across the UAE and India.</p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-3">
            {footerLinks.map((link) => (
              <a key={link.label} href={link.href} onClick={(e) => { e.preventDefault(); scrollTo(link.href) }} className="rounded-md px-3 py-2 text-sm font-bold text-navy-700 transition hover:bg-navy-50 hover:text-gold-700">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-8 flex flex-col gap-2 border-t border-navy-100 pt-6 text-xs font-semibold text-navy-500 sm:flex-row sm:items-center sm:justify-between">
          <p>(c) {new Date().getFullYear()} FINOVA Financial Innovation. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="/privacy" className="hover:text-navy-950">Privacy</a>
            <a href="/terms" className="hover:text-navy-950">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
