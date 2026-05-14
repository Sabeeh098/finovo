import { motion } from 'framer-motion'
import { Search, ClipboardList, FileCheck, TrendingUp } from 'lucide-react'

const steps = [
  {
    step: '01',
    title: 'Discovery',
    description: 'We begin by understanding your business, goals, and financial landscape through an in-depth consultation.',
    icon: Search,
  },
  {
    step: '02',
    title: 'Strategy',
    description: 'Our team crafts a tailored financial strategy aligned with your objectives and regulatory requirements.',
    icon: ClipboardList,
  },
  {
    step: '03',
    title: 'Execution',
    description: 'We implement the plan with precision, handling compliance, reporting, and adjustments every step of the way.',
    icon: FileCheck,
  },
  {
    step: '04',
    title: 'Optimization',
    description: 'Ongoing monitoring and strategic refinements ensure your financial operations continue to improve over time.',
    icon: TrendingUp,
  },
]

export default function Process() {
  return (
    <section id="process" className="relative py-20 lg:py-28 bg-navy-950">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 lg:mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-navy-900/70 border border-navy-800 rounded-full text-xs font-semibold uppercase tracking-wider text-gold-500 mb-4">
            How We Work
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-navy-50 mb-6">
            Our{' '}
            <span className="gradient-text">Proven Process</span>
          </h2>
          <p className="text-navy-400 text-lg leading-relaxed">
            A structured, transparent approach that takes you from uncertainty
            to financial clarity — every single time.
          </p>
        </motion.div>
      </div>

      {/* Process Steps */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-gold-500/40 via-gold-500/20 to-transparent hidden md:block" />

          <div className="space-y-12 lg:space-y-16">
            {steps.map((step, i) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="relative flex flex-col md:flex-row gap-6 md:gap-10"
                >
                  {/* Step Number & Icon */}
                  <div className="flex md:flex-col items-center gap-4 md:items-center shrink-0">
                    <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-white/60 backdrop-blur-sm border border-navy-800 shadow-card z-10">
                      <Icon className="w-6 h-6 text-gold-500" />
                    </div>
                    <span className="text-sm font-bold text-gold-500 tracking-wider">
                      {step.step}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 bg-white/60 backdrop-blur-sm border border-navy-800 rounded-2xl p-6 lg:p-8 shadow-card hover:shadow-card-hover transition-shadow duration-300">
                    <h3 className="text-xl font-semibold text-navy-50 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-navy-400 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
