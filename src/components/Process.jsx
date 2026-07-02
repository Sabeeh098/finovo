import { motion } from 'framer-motion'

const steps = [
  ['Discovery', 'We review your structure, deadlines, records, systems, and current finance questions.'],
  ['Plan', 'We agree scope, owners, dates, deliverables, and the level of advisory support required.'],
  ['Execute', 'The team prepares the work, resolves queries, and runs senior review before delivery.'],
  ['Improve', 'Recurring work is refined each cycle so reporting, controls, and decisions get cleaner.'],
]

export default function Process() {
  return (
    <section id="process" className="section-padding bg-cream-50">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <p className="eyebrow">Process</p>
          <h2 className="section-title">A clear engagement rhythm from first review to final advice.</h2>
          <p className="section-copy">The process is simple on purpose: understand the business, set the plan, complete the work, and keep improving.</p>
        </motion.div>
        <div className="mt-12 grid gap-5 lg:grid-cols-4">
          {steps.map(([title, description], index) => (
            <motion.article key={title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.05 }} className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gold-50 font-mono text-sm font-semibold text-gold-700 ring-1 ring-gold-200">{String(index + 1).padStart(2, '0')}</div>
              <h3 className="mt-8 text-xl font-extrabold text-navy-950">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-navy-600">{description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
