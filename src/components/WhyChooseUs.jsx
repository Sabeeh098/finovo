import { motion } from 'framer-motion'
import Reveal from './Reveal'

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
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="lg:sticky lg:top-32">
            <Reveal className="section-title" text="A firm built for clarity, deadlines, and better decisions." />
            <p className="section-copy">We pair compliance discipline with advisory judgment, so the numbers do more than close a file.</p>
          </motion.div>
          <div className="divide-y divide-navy-100 border-t border-navy-100">
            {reasons.map(([title, description], index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="group relative -mx-5 grid gap-2 rounded-2xl px-5 py-7 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-cream-50 sm:grid-cols-[240px_1fr] sm:gap-8"
              >
                <span className="pointer-events-none absolute left-0 top-1/2 h-0 w-[3px] -translate-y-1/2 rounded-full bg-gold-500 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:h-12" />
                <span className="pointer-events-none absolute right-5 top-7 font-mono text-xs font-semibold tracking-[0.16em] text-navy-300 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:opacity-100 sm:right-6">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="text-base font-extrabold leading-6 text-navy-950 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-2">
                  {title}
                </h3>
                <p className="max-w-2xl text-sm leading-7 text-navy-600 transition-colors duration-500 group-hover:text-navy-800">
                  {description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
