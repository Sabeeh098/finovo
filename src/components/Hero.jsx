import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Phone } from 'lucide-react'

const glide = [0.32, 0.72, 0, 1]

const stack = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
}

const rise = {
  hidden: { opacity: 0, y: 28, filter: 'blur(10px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: glide } },
}

const facts = [
  { value: '15+', label: 'Years in practice' },
  { value: '500+', label: 'Engagements delivered' },
  { value: 'UAE · IN', label: 'Desks on the ground' },
]

export default function Hero() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const plateY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100dvh] items-end overflow-hidden bg-navy-950"
    >
      {/* ---------- cinematic plate ---------- */}
      <motion.div style={{ y: plateY }} className="pointer-events-none absolute inset-0 -bottom-[14%]">
        <motion.img
          src="/finova-advisory-table.png"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover [filter:contrast(1.08)_saturate(1.05)]"
          fetchPriority="high"
          initial={{ scale: 1.12 }}
          animate={{ scale: 1.02 }}
          transition={{ duration: 1.8, ease: glide }}
        />
      </motion.div>

      {/* wash: dark enough to hold type, warm enough to keep the photo alive */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/40" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/45 to-navy-950/70" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-navy-950 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-cream-50 to-transparent" />

      {/* edge label */}
      <span className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 rotate-90 font-mono text-[10px] font-semibold uppercase tracking-[0.4em] text-white/25 xl:block">
        Dubai · United Arab Emirates
      </span>

      <motion.div
        variants={stack}
        initial="hidden"
        animate="show"
        className="container-custom relative w-full pb-24 pt-40 lg:pb-28 lg:pt-48"
      >
        <motion.span
          variants={rise}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-cream-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
        >
          <motion.span
            animate={{ opacity: [1, 0.3, 1], scale: [1, 0.8, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1.5 rounded-full bg-gold-400"
          />
          Chartered accounting practice
        </motion.span>

        <motion.h1
          variants={rise}
          className="mt-8 max-w-[19ch] text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-cream-50 sm:text-[3.4rem] lg:text-[4.4rem]"
        >
          Your <span className="text-gold-300">Trusted Partner</span> for Accounting, Audit &amp; Tax
        </motion.h1>

        <motion.p variants={rise} className="mt-7 max-w-xl text-base leading-8 text-navy-100/90 sm:text-lg">
          Accurate financial reporting, compliance and expert advisory to support confident business decisions.
        </motion.p>

        <motion.div variants={rise} className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
          <button
            onClick={() => scrollToSection('services')}
            className="focus-ring group inline-flex items-center gap-4 rounded-full bg-cream-50 py-2 pl-7 pr-2 text-sm font-bold text-navy-950 shadow-lift transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-gold-400 active:scale-[0.98]"
          >
            Explore services
            <span className="grid h-10 w-10 place-items-center rounded-full bg-navy-950/10 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105 group-hover:bg-navy-950/20">
              <ArrowUpRight
                size={16}
                strokeWidth={1.5}
                className="transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-[2px] group-hover:translate-x-[2px]"
              />
            </span>
          </button>

          <a
            href="tel:+971544469401"
            className="focus-ring group inline-flex items-center gap-3 text-sm font-semibold text-cream-100 transition-colors duration-500 hover:text-gold-300"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/[0.06] transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:border-gold-300/50 group-hover:bg-white/10">
              <Phone size={15} strokeWidth={1.5} />
            </span>
            +971 54 446 9401
          </a>
        </motion.div>

        <motion.dl
          variants={rise}
          className="mt-14 grid max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:mt-16"
        >
          {facts.map((fact) => (
            <div key={fact.label} className="bg-navy-950/70 px-4 py-5 sm:px-6">
              <dt className="text-2xl font-extrabold tracking-tight text-cream-50 sm:text-3xl">{fact.value}</dt>
              <dd className="mt-2 font-mono text-[10px] font-semibold uppercase leading-4 tracking-[0.14em] text-navy-300">
                {fact.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  )
}
