import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowUpRight, Briefcase, FileSpreadsheet, Receipt, Scale, ShieldCheck, TrendingUp } from 'lucide-react'
import Reveal from './Reveal'

const categories = [
  {
    id: 'accounting',
    label: 'Accounting & Reporting',
    icon: FileSpreadsheet,
    summary: 'Books that stay current, and reports your management team can act on.',
    items: [
      { name: 'Accounting & Bookkeeping', detail: 'Accurate and organized financial records.' },
      { name: 'MIS Reporting Services', detail: 'Timely reports for better business decisions.' },
      { name: 'Part-Time Accounting Services', detail: 'Flexible and cost-effective accounting support.' },
      { name: 'Financial Services', detail: 'Financial solutions tailored to business needs.' },
    ],
  },
  {
    id: 'audit',
    label: 'Audit & Assurance',
    icon: ShieldCheck,
    summary: 'Independent review of controls, records and tax positions.',
    items: [
      { name: 'Internal Audit', detail: 'Identify risks and improve internal controls.' },
      { name: 'Corporate Tax Audit', detail: 'Review tax records and ensure corporate tax compliance.' },
    ],
  },
  {
    id: 'tax',
    label: 'UAE Tax Services',
    icon: Receipt,
    summary: 'Registration, filing and record-keeping under UAE VAT rules.',
    items: [
      { name: 'UAE VAT Registration & Return Filing', detail: 'Complete VAT registration and filing support.' },
      { name: 'VAT Accounting Services', detail: 'Accurate VAT records and compliance management.' },
    ],
  },
  {
    id: 'advisory',
    label: 'Business & Advisory',
    icon: Briefcase,
    summary: 'From company formation to the numbers behind your next decision.',
    items: [
      { name: 'Company Registration', detail: 'Complete support for business setup and registration.' },
      { name: 'Business Set-Up & Support Services', detail: 'Assistance for smooth business establishment and operations.' },
      { name: 'Budgeting & Forecasting', detail: 'Plan finances, manage costs and support future growth.' },
      { name: 'Business Advisory Services', detail: 'Practical guidance for better business decisions.' },
    ],
  },
  {
    id: 'compliance',
    label: 'Compliance & Risk',
    icon: Scale,
    summary: 'Regulatory obligations handled before they become findings.',
    items: [
      { name: 'Anti-Money Laundering (AML)', detail: 'Support for AML compliance and risk management.' },
    ],
  },
  {
    id: 'investment',
    label: 'Investment & Risk',
    icon: TrendingUp,
    summary: 'Know what your portfolio earned, and what it exposed you to.',
    items: [
      { name: 'Investment Performance Analysis & Risk Reporting', detail: 'Track investment performance and assess financial risks.' },
    ],
  },
]

const spring = { type: 'spring', stiffness: 140, damping: 22 }
const ease = [0.16, 1, 0.3, 1]

export default function Services() {
  const trackRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  })

  // scroll position drives the active desk: one slot per category, no click required
  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    const next = Math.min(categories.length - 1, Math.max(0, Math.floor(progress * categories.length)))
    setActiveIndex((current) => {
      if (next === current) return current
      setDirection(next > current ? 1 : -1)
      return next
    })
  })

  const scrollToIndex = (index) => {
    const track = trackRef.current
    if (!track) return
    const top = track.getBoundingClientRect().top + window.scrollY
    const slot = track.offsetHeight / categories.length
    window.scrollTo({ top: top + slot * (index + 0.35), behavior: 'smooth' })
  }

  const active = categories[activeIndex]
  const shift = 28 * direction

  return (
    <section id="services" className="bg-cream-50">
      <div ref={trackRef} className="relative h-[560vh] lg:h-[620vh]">
        <div className="sticky top-0 flex min-h-[100dvh] items-center overflow-hidden py-12 lg:py-16">
          <div className="container-custom w-full">
            <div className="max-w-3xl">
              <p className="eyebrow">Our Services</p>
              <Reveal className="section-title" text="Six desks, one finance function." />
            </div>

            <div className="mt-8 grid gap-6 lg:mt-11 lg:grid-cols-12 lg:gap-14">
              {/* ---------- index rail ---------- */}
              <div className="hidden lg:col-span-5 lg:flex lg:items-center">
                <div className="relative w-full pl-6">
                  <div className="absolute left-0 top-0 h-full w-px bg-navy-100" />
                  <motion.div
                    style={{ scaleY: scrollYProgress, originY: 0 }}
                    className="absolute left-0 top-0 h-full w-px bg-gold-500"
                  />

                  <ul className="divide-y divide-navy-100 border-y border-navy-100">
                    {categories.map((category, index) => {
                      const isActive = index === activeIndex
                      return (
                        <li key={category.id}>
                          <button
                            type="button"
                            onClick={() => scrollToIndex(index)}
                            aria-current={isActive ? 'true' : undefined}
                            className="focus-ring group relative flex w-full items-center gap-4 py-4 text-left transition active:translate-y-[1px]"
                          >
                            {isActive && (
                              <motion.span
                                layoutId="service-row"
                                transition={spring}
                                className="absolute -inset-x-4 inset-y-1 rounded-2xl border-l-[3px] border-gold-500 bg-white shadow-soft"
                              />
                            )}
                            <span
                              className={`relative font-mono text-xs font-semibold tracking-[0.16em] transition-colors ${
                                isActive ? 'text-gold-600' : 'text-navy-300'
                              }`}
                            >
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <motion.span
                              animate={{ x: isActive ? 6 : 0 }}
                              transition={spring}
                              className={`relative flex-1 text-lg font-extrabold leading-snug transition-colors ${
                                isActive ? 'text-navy-950' : 'text-navy-400 group-hover:text-navy-700'
                              }`}
                            >
                              {category.label}
                            </motion.span>
                            <category.icon
                              size={19}
                              strokeWidth={2}
                              className={`relative shrink-0 transition-colors ${isActive ? 'text-navy-950' : 'text-navy-200'}`}
                            />
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </div>

              {/* ---------- fixed-size stage: frame never resizes, only content swaps ---------- */}
              <div className="lg:col-span-7">
                <div className="mb-4 flex items-center gap-1.5 lg:hidden">
                  {categories.map((category, index) => (
                    <span
                      key={category.id}
                      className={`h-[3px] flex-1 rounded-full transition-colors duration-300 ${
                        index <= activeIndex ? 'bg-gold-500' : 'bg-navy-100'
                      }`}
                    />
                  ))}
                </div>

                <div className="relative h-[30rem] overflow-hidden rounded-[2rem] bg-navy-950 shadow-lift sm:h-[34rem]">
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_-8%,rgba(96,184,80,0.20),transparent_58%)]" />
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                  <motion.div
                    style={{ scaleX: scrollYProgress, originX: 0 }}
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gold-400"
                  />

                  <AnimatePresence initial={false}>
                    <motion.span
                      key={`watermark-${active.id}`}
                      initial={{ opacity: 0, y: shift }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -shift }}
                      transition={{ duration: 0.5, ease }}
                      className="pointer-events-none absolute -bottom-8 right-4 select-none font-mono text-[9rem] font-bold leading-none text-white/[0.05] sm:text-[11rem]"
                    >
                      {String(activeIndex + 1).padStart(2, '0')}
                    </motion.span>
                  </AnimatePresence>

                  <div className="relative flex h-full flex-col p-7 sm:p-9">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={active.id}
                        initial={{ opacity: 0, y: shift }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -shift }}
                        transition={{ duration: 0.36, ease }}
                        className="flex min-h-0 flex-1 flex-col"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-gold-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                            <active.icon size={19} strokeWidth={2} />
                          </span>
                          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">
                            {active.label}
                          </p>
                        </div>

                        <p className="mt-4 hidden max-w-xl text-base leading-7 text-navy-100 sm:block">
                          {active.summary}
                        </p>

                        <ul className="mt-5 border-t border-white/10 divide-y divide-white/10">
                          {active.items.map((item, index) => (
                            <motion.li
                              key={item.name}
                              initial={{ opacity: 0, x: -12 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.4, delay: 0.1 + index * 0.07, ease }}
                              className="flex gap-5 py-3"
                            >
                              <span className="mt-1 font-mono text-[11px] font-semibold tracking-[0.16em] text-navy-400">
                                {String(index + 1).padStart(2, '0')}
                              </span>
                              <div>
                                <h3 className="text-base font-extrabold leading-6 text-cream-50">{item.name}</h3>
                                <p className="mt-1 text-[13px] leading-5 text-navy-200">{item.detail}</p>
                              </div>
                            </motion.li>
                          ))}
                        </ul>
                      </motion.div>
                    </AnimatePresence>

                    {/* footer stays put across swaps, so short desks never look half-empty */}
                    <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                      <div className="flex items-center gap-2">
                        {categories.map((category, index) => (
                          <button
                            key={category.id}
                            type="button"
                            onClick={() => scrollToIndex(index)}
                            aria-label={category.label}
                            className="focus-ring group py-2"
                          >
                            <motion.span
                              animate={{ width: index === activeIndex ? 26 : 10 }}
                              transition={spring}
                              className={`block h-[3px] rounded-full ${
                                index === activeIndex ? 'bg-gold-400' : 'bg-white/20 group-hover:bg-white/40'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                      <a
                        href="#contact"
                        className="focus-ring group inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-cream-50 transition active:translate-y-[1px]"
                      >
                        Talk to this desk
                        <ArrowUpRight
                          size={14}
                          strokeWidth={2.5}
                          className="text-gold-300 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
