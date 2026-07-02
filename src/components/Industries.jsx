import { motion } from 'framer-motion'

const industries = ['E-commerce and retail', 'Real estate and construction', 'Healthcare and pharma', 'Manufacturing', 'Aviation and logistics', 'Education and training', 'Professional services', 'Family-owned groups']

export default function Industries() {
  return (
    <section id="industries" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <p className="eyebrow">Industries</p>
          <h2 className="section-title">Support shaped around how your sector works.</h2>
          <p className="section-copy">Different industries need different controls, reporting calendars, tax reviews, and management packs.</p>
        </motion.div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry, index) => (
            <motion.div key={industry} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.035 }} className="rounded-xl border border-navy-100 bg-cream-50 px-5 py-4 text-sm font-bold text-navy-800">
              {industry}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
