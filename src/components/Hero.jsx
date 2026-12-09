import { motion } from 'framer-motion'
import { ArrowDownRight, Phone } from 'lucide-react'
import Tick from './Tick'
import Stamp from './Stamp'

const expo = [0.16, 1, 0.3, 1]

// Illustrative client calendar. Dates follow UAE rules: quarterly VAT returns
// are due on the 28th after the period, corporate tax 9 months after year end.
const calendar = [
  { date: '28 Jan', item: 'VAT return', period: 'Q4 2025', status: 'filed' },
  { date: '28 Apr', item: 'VAT return', period: 'Q1 2026', status: 'filed' },
  { date: '28 Jul', item: 'VAT return', period: 'Q2 2026', status: 'filed' },
  { date: '30 Sep', item: 'Corporate tax return', period: 'FY 2025', status: 'filed' },
  { date: '28 Oct', item: 'VAT return', period: 'Q3 2026', status: 'filed' },
  { date: '15 Dec', item: 'Management report', period: 'November', status: 'review' },
]

const lines = [
  { text: 'Accounting, audit,', tone: 'text-brand-paper' },
  { text: 'tax & software', tone: 'text-brand-paper' },
  { text: 'solutions.', tone: 'text-brand-green' },
]

function ComplianceSheet() {
  return (
    <figure className="relative bg-brand-paper text-brand-navy shadow-[0_40px_80px_-20px_rgba(4,12,26,0.55)]">
      <figcaption className="flex items-end justify-between gap-6 border-b-2 border-brand-navy px-6 pb-4 pt-6">
        <div>
          <p className="kicker text-brand-greenInk">Sample client · Dubai</p>
          <p className="type-poster mt-2 text-[40px]">Compliance calendar</p>
        </div>
        <p className="type-poster text-[40px] text-brand-navy/25">2026</p>
      </figcaption>
      <table className="w-full text-left text-[14px]">
        <tbody>
          {calendar.map((row, index) => (
            <tr key={index} className="border-b border-brand-navy/15 last:border-b-0">
              <td className="h-11 w-[84px] pl-6 font-mono text-[12px] tabular-nums text-brand-navy/70">{row.date}</td>
              <td className="h-11 pr-3 font-medium">
                {row.item} <span className="hidden font-normal text-brand-navy/60 sm:inline">· {row.period}</span>
              </td>
              <td className="h-11 pr-6 text-right">
                {row.status === 'filed' ? (
                  <Tick className="ml-auto h-5 w-5 text-brand-greenInk" />
                ) : (
                  <span className="kicker whitespace-nowrap text-[10px] text-brand-blue">In review</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <motion.div
        initial={{ opacity: 0, scale: 1.6, rotate: -4 }}
        animate={{ opacity: 0.92, scale: 1, rotate: -11 }}
        transition={{ duration: 0.35, delay: 1.1, ease: [0.5, 0, 0.75, 0] }}
        className="absolute -right-4 bottom-12 text-brand-greenInk mix-blend-multiply sm:-right-10"
      >
        <Stamp />
      </motion.div>
    </figure>
  )
}

export default function Hero() {
  return (
    <section id="hero" className="relative z-10 overflow-x-clip bg-brand-navy pt-[104px] text-brand-paper">
      {/* faint ledger rules, so the navy reads as paper ruled for figures */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: 'repeating-linear-gradient(to bottom, transparent 0 47px, #f3efe6 47px 48px)' }}
      />

      <div className="container-custom relative pb-16 pt-12 lg:pb-0 lg:pt-12">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="kicker flex items-center gap-3 text-brand-green"
        >
          <span className="h-px w-10 bg-brand-green" />
          Chartered accountants · UAE &amp; India
        </motion.p>

        <h1 className="type-poster mt-8 text-[clamp(44px,9.4vw,148px)]">
          {lines.map((line, index) => (
            <span key={line.text} className="block overflow-hidden pb-[0.04em]">
              <motion.span
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.1 + index * 0.09, ease: expo }}
                className={`block ${line.tone}`}
              >
                {line.text}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-12 grid gap-12 lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: expo }}
            className="lg:pb-24"
          >
            <p className="max-w-[30rem] text-[19px] leading-[1.6] text-brand-paper/80">
              Accurate financial reporting, compliance and expert advisory to support confident business decisions.
            </p>
            <div className="mt-10 flex flex-col items-start gap-7">
              <a href="#contact" className="focus-ring btn-block group">
                Book a consultation
                <ArrowDownRight size={18} strokeWidth={2} className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <div className="flex flex-wrap gap-x-8 gap-y-3">
                {[
                  { label: '+971 54 446 9401', href: 'tel:+971544469401', region: 'UAE' },
                  { label: '+91 99461 87811', href: 'tel:+919946187811', region: 'India' },
                ].map((phone) => (
                  <a key={phone.href} href={phone.href} className="focus-ring group inline-flex items-center gap-3 text-[15px] text-brand-paper">
                    <Phone size={16} strokeWidth={1.75} className="text-brand-green" />
                    <span className="border-b border-brand-paper/30 whitespace-nowrap pb-0.5 tabular-nums transition-colors duration-200 group-hover:border-brand-green">{phone.label}</span>
                    <span className="kicker text-[10px] text-brand-paper/55">{phone.region}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* the sheet breaks out of the hero and lands on the next section */}
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: 1.5 }}
            transition={{ duration: 1, delay: 0.45, ease: expo }}
            className="relative lg:-mb-40 lg:ml-auto lg:w-[560px]"
          >
            <ComplianceSheet />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
