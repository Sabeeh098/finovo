import { motion } from 'framer-motion'
import Reveal from './Reveal'

const pillars = [
  ['Our Mission', 'To deliver high-quality, reliable financial services that ensure compliance and support business growth.'],
  ['Our Vision', 'To be a trusted financial partner known for professionalism, accuracy, and long-term value creation.'],
]

export default function About() {
  return (
    <section id="about" className="section-padding bg-cream-50">
      <div className="container-custom">
        {/* TODO: real team or office photo, 1200x900, replaces the pillar column visual when available */}
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <Reveal className="section-title" text="Finova is a professional services firm." />
            <p className="section-copy">Offering accounting, auditing, tax, and advisory solutions to businesses in UAE and India.</p>
            <p className="mt-5 max-w-2xl text-base leading-7 text-navy-600">We help organizations maintain financial discipline, ensure compliance, and improve performance through structured financial management.</p>
          </motion.div>
          <div className="grid gap-8 lg:pt-2">
            {pillars.map(([title, body], index) => (
              <motion.div key={title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.06 }} className="border-l-2 border-gold-500 pl-6">
                <h3 className="text-lg font-extrabold text-navy-950">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-navy-600">{body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
