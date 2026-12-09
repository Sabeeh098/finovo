import { APPS_PATH, POS_PATH } from '../routes'

const serviceLinks = [
  { label: 'Accounting & reporting', href: '/#services' },
  { label: 'Audit & assurance', href: '/#services' },
  { label: 'UAE tax', href: '/#services' },
  { label: 'POS software UAE', href: POS_PATH },
  { label: 'Mobile app development', href: APPS_PATH },
]

const firmLinks = [
  { label: 'About', href: '/#about' },
  { label: 'Industries', href: '/#industries' },
  { label: 'Process', href: '/#process' },
  { label: 'Contact', href: '/#contact' },
]

const offices = [
  { region: 'United Arab Emirates', phone: '+971 54 446 9401', href: 'tel:+971544469401' },
  { region: 'India', phone: '+91 99461 87811', href: 'tel:+919946187811' },
]

function LinkList({ title, links }) {
  return (
    <nav aria-label={title}>
      <p className="kicker text-brand-green">{title}</p>
      <ul className="mt-5 grid gap-2.5 text-[15px]">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} className="focus-ring rounded text-brand-paper/80 transition-colors duration-150 hover:text-brand-paper">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function Footer() {
  return (
    <footer className="bg-brand-deep text-brand-paper">
      <div className="container-custom pb-10 pt-20">
        <div className="grid gap-14 lg:grid-cols-[4fr_3fr_2fr_2fr]">
          <div>
            <div className="inline-flex rounded-xl bg-brand-paper px-5 py-3.5">
              <img src="/logo.png" alt="FINOVA Financial Innovation" className="h-11 w-auto object-contain mix-blend-multiply" />
            </div>
            <p className="mt-6 max-w-[24rem] text-[16px] leading-[1.65] text-brand-paper/70">
              Accounting, audit, tax and advisory for businesses across the UAE and India.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
              <a href="mailto:finovafinancialinnovation@gmail.com" className="focus-ring break-all rounded text-brand-paper/80 transition-colors duration-150 hover:text-brand-paper">
                finovafinancialinnovation@gmail.com
              </a>
              <a href="https://www.instagram.com/finova__financial_innovation" target="_blank" rel="noopener noreferrer" className="focus-ring rounded text-brand-paper/80 transition-colors duration-150 hover:text-brand-paper">
                Instagram
              </a>
            </div>
          </div>

          <div>
            <p className="kicker text-brand-green">Offices</p>
            <ul className="mt-5 grid gap-5">
              {offices.map((office) => (
                <li key={office.region} className="border-t border-brand-paper/15 pt-4">
                  <p className="text-[15px] font-semibold">{office.region}</p>
                  <a href={office.href} className="focus-ring mt-1 inline-block rounded text-[15px] tabular-nums text-brand-paper/70 transition-colors duration-150 hover:text-brand-paper">
                    {office.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <LinkList title="Services" links={serviceLinks} />
          <LinkList title="The firm" links={firmLinks} />
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-brand-paper/15 pt-6 text-[13px] text-brand-paper/55 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} FINOVA Financial Innovation. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="/privacy" className="transition-colors duration-150 hover:text-brand-paper">Privacy</a>
            <a href="/terms" className="transition-colors duration-150 hover:text-brand-paper">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
