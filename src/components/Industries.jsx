import { motion } from 'framer-motion'
import { ShoppingBag, Building2, Stethoscope, HardHat, Plane, GraduationCap } from 'lucide-react'

const industries = [
  { title: 'E-Commerce & Retail', description: 'Inventory accounting, VAT compliance, and financial optimization for online and physical retail businesses.', icon: ShoppingBag },
  { title: 'Real Estate & Construction', description: 'Project cost accounting, REIT advisory, and compliance for developers, contractors, and property firms.', icon: Building2 },
  { title: 'Healthcare & Pharma', description: 'Regulatory financial reporting, practice management, and tax strategy for healthcare providers and pharmacies.', icon: Stethoscope },
  { title: 'Manufacturing & Industrial', description: 'Cost analysis, supply chain finance, and compliance for manufacturers and industrial operations.', icon: HardHat },
  { title: 'Aviation & Logistics', description: 'Specialized financial services for airlines, freight forwarders, and logistics companies operating across borders.', icon: Plane },
  { title: 'Education & Training', description: 'Financial planning, grant management, and compliance solutions for educational institutions and training centers.', icon: GraduationCap },
]

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const card = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
}

export default function Industries() {
  return (
    <section id="industries" className="relative py-20 lg:py-28 bg-navy-900">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 lg:mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-navy-800/70 border border-navy-700 rounded-full text-xs font-semibold uppercase tracking-wider text-gold-500 mb-4">
            Industries
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-navy-50 mb-6">
            Industry-Specific{' '}
            <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-navy-400 text-lg leading-relaxed">
            Every industry has its own financial language. We speak them all
            fluently, delivering tailored solutions that address your unique
            challenges.
          </p>
        </motion.div>
      </div>

      {/* Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {industries.map((industry) => {
            const Icon = industry.icon
            return (
              <motion.div
                key={industry.title}
                variants={card}
                className="group relative p-6 lg:p-8 bg-white/60 backdrop-blur-sm border border-navy-800 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-1"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold-400/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gold-400/10 border border-gold-400/20 mb-5 group-hover:bg-gold-400/20 group-hover:border-gold-400/30 transition-all duration-300">
                    <Icon className="w-5 h-5 text-gold-500" />
                  </div>
                  <h3 className="text-lg font-semibold text-navy-50 mb-3 group-hover:text-gold-500 transition-colors duration-300">
                    {industry.title}
                  </h3>
                  <p className="text-navy-400 text-sm leading-relaxed">
                    {industry.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
