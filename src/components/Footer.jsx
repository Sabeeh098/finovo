import { Instagram, Mail, MapPin, Phone } from 'lucide-react'

const footerLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

const contactRows = [
  {
    icon: Phone,
    values: [
      { text: '+971 54 446 9401', tag: 'UAE', href: 'tel:+971544469401' },
      { text: '+91 99461 87811', tag: 'India', href: 'tel:+919946187811' },
    ],
  },
  {
    icon: Mail,
    values: [{ text: 'finovafinancialinnovation@gmail.com', href: 'mailto:finovafinancialinnovation@gmail.com' }],
  },
  {
    icon: Instagram,
    values: [
      {
        text: 'finova__financial_innovation',
        href: 'https://www.instagram.com/finova__financial_innovation',
        external: true,
      },
    ],
  },
  { icon: MapPin, values: [{ text: 'UAE | India' }] },
]

export default function Footer() {
  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-navy-100 bg-cream-50">
      <div className="container-custom py-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr_auto]">
          <div>
            <img src="/logo.png" alt="FINOVA" className="h-12 w-auto object-contain" />
            <p className="mt-4 max-w-md text-sm leading-7 text-navy-600">
              Accounting, audit, tax, and advisory services for businesses across the UAE and India.
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-600">
              Connect with FINOVA
            </p>
            <ul className="mt-5 grid gap-4">
              {contactRows.map((row, index) => (
                <li key={index} className="flex items-center gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-navy-100 bg-white text-navy-700">
                    <row.icon size={14} strokeWidth={1.75} />
                  </span>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">
                    {row.values.map((value) => {
                      const body = (
                        <>
                          <span className="break-words">{value.text}</span>
                          {value.tag && (
                            <span className="ml-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-navy-400">
                              {value.tag}
                            </span>
                          )}
                        </>
                      )

                      return value.href ? (
                        <a
                          key={value.text}
                          href={value.href}
                          {...(value.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          className="focus-ring inline-flex items-center rounded text-sm font-semibold text-navy-700 transition-colors duration-300 hover:text-gold-700"
                        >
                          {body}
                        </a>
                      ) : (
                        <span key={value.text} className="inline-flex items-center text-sm font-semibold text-navy-700">
                          {body}
                        </span>
                      )
                    })}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo(link.href)
                }}
                className="focus-ring rounded-md px-3 py-2 text-sm font-bold text-navy-700 transition hover:bg-white hover:text-gold-700"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-navy-100 pt-6 text-xs font-semibold text-navy-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} FINOVA Financial Innovation. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="/privacy" className="hover:text-navy-950">Privacy</a>
            <a href="/terms" className="hover:text-navy-950">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
