import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

const services = [
  {
    title: 'Audit & Assurance',
    description: 'Comprehensive audit services designed to enhance transparency and ensure regulatory compliance.',
    items: [
      'Statutory Audit',
      'Internal Audit',
      'Tax Audit',
      'Sales Audit',
      'Risk Management Audit',
      'Liquidation Audit',
      'Agreed-Upon Procedures',
      'Fraud Detection',
    ],
    featured: true,
  },
  {
    title: 'Tax & Compliance',
    description: 'End-to-end tax solutions to help your business stay compliant and efficient.',
    items: [
      'VAT Registration & Deregistration',
      'VAT Return Filing',
      'VAT Accounting',
      'Corporate Tax Filing',
      'Corporate Tax Advisory',
    ],
  },
  {
    title: 'Accounting Services',
    description: 'Reliable accounting solutions to maintain accurate and up-to-date financial records.',
    items: [
      'Full-Time Virtual Accounting',
      'Accounting Supervision & Review',
      'Accounts Outsourcing',
      'MIS Reporting',
    ],
  },
  {
    title: 'Advisory & CFO Services',
    description: 'Strategic financial support to strengthen planning and decision-making.',
    items: [
      'CFO Services',
      'Budgeting & Forecasting',
      'Financial Projections',
      'Business Valuation',
    ],
  },
  {
    title: 'Business Support',
    description: 'Supporting your business setup and operational requirements.',
    items: [
      'Company Formation',
    ],
  },
]

export default function Services() {
  return (
    <section id="services" className="section-padding bg-cream-50">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <p className="eyebrow">Our Services</p>
          <h2 className="section-title">A complete finance desk for growing companies.</h2>
          <p className="section-copy">Choose focused support for one compliance requirement, or build a recurring finance function with FINOVA.</p>
        </motion.div>
        <div className="mt-12 grid gap-5 lg:grid-cols-6">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className={`rounded-2xl border border-navy-100 p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift ${
                service.featured ? 'bg-navy-950 text-cream-50 lg:col-span-3 lg:row-span-2' : 'bg-white lg:col-span-3'
              }`}
            >
              <div className={`mb-5 font-mono text-sm font-semibold ${service.featured ? 'text-gold-300' : 'text-gold-600'}`}>
                {String(index + 1).padStart(2, '0')}
              </div>
              <h3 className={`text-xl font-extrabold ${service.featured ? 'text-cream-50' : 'text-navy-950'}`}>{service.title}</h3>
              <p className={`mt-3 text-sm leading-7 ${service.featured ? 'text-navy-200' : 'text-navy-600'}`}>{service.description}</p>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {service.items.map((item) => (
                  <li key={item} className={`flex items-start gap-2 text-sm font-semibold leading-6 ${service.featured ? 'text-cream-50' : 'text-navy-800'}`}>
                    <Check size={15} strokeWidth={3} className={`mt-1 shrink-0 ${service.featured ? 'text-gold-300' : 'text-gold-600'}`} />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
