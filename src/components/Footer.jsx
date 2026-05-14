import { motion } from 'framer-motion'
import { Linkedin, Twitter, Facebook, Instagram, ArrowUpRight } from 'lucide-react'

const footerLinks = {
  services: [
    { label: 'Audit & Assurance', href: '#services' },
    { label: 'Tax Planning', href: '#services' },
    { label: 'Corporate Advisory', href: '#services' },
    { label: 'Financial Advisory', href: '#services' },
    { label: 'Business Setup', href: '#services' },
  ],
  company: [
    { label: 'About Us', href: '#about' },
    { label: 'Industries', href: '#industries' },
    { label: 'Our Process', href: '#process' },
    { label: 'Careers', href: '#' },
    { label: 'Contact', href: '#contact' },
  ],
  support: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
    { label: 'FAQ', href: '#' },
  ],
}

const socialLinks = [
  { icon: Linkedin, href: '#' },
  { icon: Twitter, href: '#' },
  { icon: Facebook, href: '#' },
  { icon: Instagram, href: '#' },
]

export default function Footer() {
  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-navy-900 border-t border-navy-800">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-12 lg:mb-16">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.png"
                alt="Finova Logo"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-navy-400 text-sm leading-relaxed mb-6 max-w-sm">
              Bridging financial excellence across the UAE and India. Your
              trusted partner for audit, tax, and advisory services.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.href}
                    href={social.href}
                    className="flex items-center justify-center w-10 h-10 rounded-xl bg-navy-800 border border-navy-700 text-navy-400 hover:text-gold-500 hover:border-gold-400/30 hover:bg-navy-700 transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([key, links]) => (
            <div key={key}>
              <h4 className="text-xs font-bold uppercase tracking-widest text-navy-50 mb-4">
                {key}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        if (link.href.startsWith('#')) {
                          e.preventDefault()
                          scrollTo(link.href)
                        }
                      }}
                      className="flex items-center gap-1 text-sm text-navy-400 hover:text-gold-500 transition-colors duration-200"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-navy-400">
            &copy; {new Date().getFullYear()} Finova Financial Innovation. All
            rights reserved.
          </p>
          <p className="text-xs text-navy-500">
            Dubai · Mumbai · Abu Dhabi
          </p>
        </div>
      </div>
    </footer>
  )
}
