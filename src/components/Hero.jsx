import { ArrowRight, ShieldCheck, TrendingUp, FileText, BarChart3 } from 'lucide-react'
import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.25, 0.1, 0.25, 1] },
  }),
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const services = [
  { label: 'Accounting', icon: FileText },
  { label: 'Auditing', icon: ShieldCheck },
  { label: 'Tax Advisory', icon: TrendingUp },
  { label: 'Compliance', icon: BarChart3 },
]

export default function Hero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Main background */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-950 to-navy-900" />

      {/* Decorative grid pattern */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(rgba(83,92,114,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(83,92,114,0.04) 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />

      {/* Large decorative circle */}
      <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full border border-navy-800/50" />
      <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full border border-navy-800/30" />
      <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full border border-navy-800/10" />

      {/* Ambient glow */}
      <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-gold-500/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-gold-400/4 rounded-full blur-[120px]" />

      {/* Decorative corner elements */}
      <div className="absolute top-20 left-8 hidden lg:block">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col items-center gap-2"
        >
          <div className="w-px h-16 bg-gradient-to-b from-gold-500/40 to-transparent" />
          <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-navy-500 rotate-90 origin-left translate-y-8">
            Excellence
          </span>
        </motion.div>
      </div>

      <div className="absolute bottom-32 right-8 hidden lg:block">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-navy-500 -rotate-90 origin-right -translate-y-8">
            Integrity
          </span>
          <div className="w-px h-16 bg-gradient-to-t from-gold-500/40 to-transparent" />
        </motion.div>
      </div>

      {/* Floating decorative cards */}
      <div className="absolute top-1/4 left-[6%] hidden xl:block">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="p-4 bg-navy-900/80 backdrop-blur-sm rounded-2xl border border-navy-800 shadow-premium"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <div className="text-xs text-navy-400">Revenue Growth</div>
              <div className="text-sm font-semibold text-navy-200">+24.8%</div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-1/3 right-[6%] hidden xl:block">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="p-4 bg-navy-900/80 backdrop-blur-sm rounded-2xl border border-navy-800 shadow-premium"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <div className="text-xs text-navy-400">Compliance Rate</div>
              <div className="text-sm font-semibold text-navy-200">99.8%</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Tagline Badge */}
          <motion.div
            custom={0}
            variants={fadeUp}
            className="inline-flex items-center gap-2.5 px-5 py-2 bg-navy-900/80 border border-navy-800 rounded-full"
          >
            <span className="w-1.5 h-1.5 bg-gold-400 rounded-full" />
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-400">
              UAE & India — Trusted Financial Partner
            </span>
            <span className="w-1.5 h-1.5 bg-gold-400 rounded-full" />
          </motion.div>

          {/* Headline */}
          <motion.h1
            custom={1}
            variants={fadeUp}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif leading-tight mb-6 mt-8"
          >
            <span className="text-navy-50">Your Business Deserves </span>
            <br />
            <span className="gradient-text">Unmatched Financial Clarity</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            custom={2}
            variants={fadeUp}
            className="text-lg sm:text-xl text-navy-400 max-w-2xl leading-relaxed mb-10"
          >
            From start-ups to established enterprises, we deliver audit, tax,
            and compliance solutions that fuel growth and inspire confidence.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div custom={3} variants={fadeUp} className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => scrollToSection('contact')}
              className="group relative inline-flex items-center gap-2.5 px-8 py-4 bg-gold-500 text-navy-950 text-sm font-semibold rounded-xl overflow-hidden transition-all duration-300 shadow-gold hover:shadow-gold-lg hover:-translate-y-0.5"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-gold-400 to-gold-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative flex items-center gap-2.5">
                Schedule a Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="group inline-flex items-center gap-2.5 px-8 py-4 border border-navy-700 text-navy-300 hover:text-navy-50 hover:bg-navy-800/50 text-sm font-semibold rounded-xl transition-all duration-300"
            >
              Explore Our Services
            </button>
          </motion.div>

          {/* Service Badges */}
          <motion.div
            custom={4}
            variants={fadeUp}
            className="flex flex-wrap justify-center gap-3 mt-16 pt-10 border-t border-navy-800/50"
          >
            {services.map((svc) => {
              const Icon = svc.icon
              return (
                <div
                  key={svc.label}
                  className="group flex items-center gap-2.5 px-4 py-2.5 bg-navy-900/80 border border-navy-800 rounded-xl text-navy-400 hover:text-gold-400 hover:border-gold-500/20 hover:bg-navy-800/50 transition-all duration-300 cursor-default"
                >
                  <Icon className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-xs font-semibold tracking-wide uppercase">
                    {svc.label}
                  </span>
                </div>
              )
            })}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy-950 to-transparent pointer-events-none" />
    </section>
  )
}
