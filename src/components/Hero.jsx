import { motion } from 'framer-motion'

export default function Hero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="relative overflow-x-hidden bg-transparent pt-32 lg:pt-40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-cream-50 to-transparent" />
      <div className="container-custom flex min-w-0 flex-col items-center gap-8 py-16 text-center sm:py-20 lg:py-28">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl text-[2.1rem] font-extrabold leading-[1.1] tracking-normal text-navy-950 sm:text-5xl lg:text-6xl"
        >
          Your Trusted Partner for Accounting, Audit &amp; Tax Solutions
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl text-base leading-8 text-navy-600 sm:text-lg"
        >
          Accurate financial reporting, compliance and expert advisory&mdash;designed to support confident business decisions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="flex w-full max-w-md flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row"
        >
          <button onClick={() => scrollToSection('contact')} className="focus-ring group inline-flex items-center justify-center gap-3 rounded-xl bg-navy-950 px-7 py-4 text-sm font-bold text-cream-50 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:bg-gold-600 active:scale-[0.98]">
            Get a Free Consultation
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/10 transition group-hover:translate-x-0.5">&gt;</span>
          </button>
          <button onClick={() => scrollToSection('services')} className="focus-ring rounded-xl border border-navy-200 bg-white/80 px-7 py-4 text-sm font-bold text-navy-900 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:border-gold-300 hover:text-gold-700 active:scale-[0.98]">
            Explore Our Services
          </button>
        </motion.div>
      </div>
    </section>
  )
}
