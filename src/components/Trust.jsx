import { motion } from 'framer-motion'

const stats = [
  { value: '15+', label: 'Years of professional experience' },
  { value: '500+', label: 'Client engagements supported' },
  { value: '3', label: 'Regional offices and partner desks' },
  { value: 'UAE + India', label: 'Cross-border advisory focus' },
]

export default function Trust() {
  return (
    <section className="bg-navy-950 py-12 text-cream-50">
      <div className="container-custom">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.05 }} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="font-mono text-2xl font-semibold text-gold-300">{stat.value}</div>
              <p className="mt-3 text-sm font-semibold leading-6 text-navy-200">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
