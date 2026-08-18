import { motion } from 'framer-motion'
import Reveal from './Reveal'

const industries = ['E-commerce and retail', 'Real estate and construction', 'Healthcare and pharma', 'Manufacturing', 'Aviation and logistics', 'Education and training', 'Professional services', 'Family-owned groups']

export default function Industries() {
  return (
    <section id="industries" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <Reveal className="section-title" text="Support shaped around how your sector works." />
          <p className="section-copy max-w-none md:whitespace-nowrap">Different industries need different controls, reporting calendars, tax reviews, and management packs.</p>
        </motion.div>
        <div className="mt-10 flex flex-wrap gap-3">
          {industries.map((industry, index) => (
            <motion.span key={industry} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: index * 0.03 }} className="rounded-full border border-navy-200 bg-cream-50 px-5 py-2.5 text-sm font-bold text-navy-800">
              {industry}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}
