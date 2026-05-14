import { motion } from 'framer-motion'
import { 
  Calculator, FileSearch, Scale, PieChart, Building2, LineChart 
} from 'lucide-react'

const services = [
  {
    title: 'Audit & Assurance',
    description: 'Comprehensive audit services ensuring transparency, accuracy, and full regulatory compliance for your financial statements.',
    icon: FileSearch,
    features: ['Financial Audits', 'Internal Audits', 'Compliance Reviews'],
  },
  {
    title: 'Tax Planning & Compliance',
    description: 'Strategic tax planning and seamless compliance across UAE and India, minimizing liabilities while maximizing savings.',
    icon: Calculator,
    features: ['Corporate Tax', 'VAT Services', 'International Tax'],
  },
  {
    title: 'Corporate Law Advisory',
    description: 'Expert guidance on corporate governance, entity structuring, and legal compliance for businesses of all sizes.',
    icon: Scale,
    features: ['Company Formation', 'Governance', 'Contracts'],
  },
  {
    title: 'Financial Advisory',
    description: 'Strategic financial planning and advisory services to help you make informed decisions and drive business growth.',
    icon: PieChart,
    features: ['Financial Planning', 'Risk Management', 'M&A Support'],
  },
  {
    title: 'Business Setup & Licensing',
    description: 'End-to-end support for establishing your business presence in the UAE and India, from licensing to operational setup.',
    icon: Building2,
    features: ['Company Registration', 'Licensing', 'PRO Services'],
  },
  {
    title: 'Management Reporting',
    description: 'Custom dashboards and insightful reports that give you real-time visibility into your business performance.',
    icon: LineChart,
    features: ['KPIs & Dashboards', 'Cash Flow Analysis', 'Budgeting'],
  },
]

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const card = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
}

export default function Services() {
  return (
    <section id="services" className="relative py-20 lg:py-28 bg-navy-950">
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
            What We Offer
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-navy-50 mb-6">
            Comprehensive{' '}
            <span className="gradient-text">Financial Services</span>
          </h2>
          <p className="text-navy-400 text-lg leading-relaxed">
            Navigating the complexities of UAE and Indian financial regulations
            requires expertise you can trust. Here is how we can help.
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
          {services.map((service) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                variants={card}
                className="group relative p-6 lg:p-8 bg-white/60 backdrop-blur-sm border border-navy-800 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-1"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold-400/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gold-400/10 border border-gold-400/20 mb-5 group-hover:bg-gold-400/20 group-hover:border-gold-400/30 transition-all duration-300">
                    <Icon className="w-5 h-5 text-gold-500" />
                  </div>

                  <h3 className="text-lg font-semibold text-navy-50 mb-3 group-hover:text-gold-500 transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-navy-400 text-sm leading-relaxed mb-5">
                    {service.description}
                  </p>

                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-navy-400">
                        <span className="w-1 h-1 bg-gold-500 rounded-full shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
