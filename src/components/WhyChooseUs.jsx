import { motion } from 'framer-motion'

const reasons = [
  ['Experienced and qualified professionals', 'Our team brings strong technical expertise and practical experience to deliver reliable financial solutions.'],
  ['UAE & India regulatory expertise', 'We ensure your business remains fully compliant with the latest regulatory requirements in both regions.'],
  ['Accurate and timely reporting', 'We provide precise financial reports on time to support effective decision-making.'],
  ['Industry knowledge', 'Our experience across multiple industries helps us offer relevant and actionable financial advice.'],
  ['Client-focused service', 'We prioritize your needs with prompt communication and consistent, dependable support.'],
]

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <p className="eyebrow">Why FINOVA</p>
            <h2 className="section-title">A firm built for clarity, deadlines, and better decisions.</h2>
            <p className="section-copy">We pair compliance discipline with advisory judgment, so the numbers do more than close a file.</p>
          </motion.div>
          <div className="grid gap-4">
            {reasons.map(([title, description], index) => (
            <motion.article key={title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.05 }} className="group rounded-2xl border border-navy-100 bg-cream-50 p-6 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-soft">
                <div className="mb-5 grid h-10 w-10 place-items-center rounded-xl bg-navy-950 font-mono text-sm font-semibold text-cream-50 transition group-hover:bg-gold-600">{String(index + 1).padStart(2, '0')}</div>
                <h3 className="text-lg font-extrabold text-navy-950">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-navy-600">{description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
