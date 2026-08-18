import { motion } from 'framer-motion'
import Reveal from './Reveal'

const ease = [0.16, 1, 0.3, 1]

const steps = [
  ['Discovery', 'We review your structure, deadlines, records, systems, and current finance questions.'],
  ['Plan', 'We agree scope, owners, dates, deliverables, and the level of advisory support required.'],
  ['Execute', 'The team prepares the work, resolves queries, and runs senior review before delivery.'],
  ['Improve', 'Recurring work is refined each cycle so reporting, controls, and decisions get cleaner.'],
]

// the rail draws across all four steps; each node pops as the line reaches it
const RAIL_DURATION = 1.7

export default function Process() {
  return (
    <section id="process" className="section-padding bg-cream-50">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <p className="eyebrow">Process</p>
          <Reveal className="section-title" text="A clear engagement rhythm from first review to final advice." />
          <p className="section-copy">The process is simple on purpose: understand the business, set the plan, complete the work, and keep improving.</p>
        </motion.div>

        <div className="relative mt-16">
          <div className="absolute inset-x-0 top-0 hidden h-0.5 bg-navy-100 lg:block" />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '0px 0px -20% 0px' }}
            transition={{ duration: RAIL_DURATION, ease }}
            className="absolute inset-x-0 top-0 hidden h-0.5 origin-left bg-gold-500 lg:block"
          />

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map(([title, description], index) => {
              const nodeDelay = (index / steps.length) * RAIL_DURATION

              return (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: nodeDelay * 0.5, ease }}
                  className="relative border-t-2 border-navy-100 pt-8 lg:border-t-0 lg:pt-10"
                >
                  {/* mobile keeps its own short stub; desktop reads off the shared rail */}
                  <motion.span
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.15 + index * 0.12, ease }}
                    className="absolute -top-0.5 left-0 h-0.5 w-12 origin-left bg-gold-500 lg:hidden"
                  />
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: '0px 0px -20% 0px' }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18, delay: nodeDelay }}
                    className="absolute -top-[7px] left-0 hidden h-4 w-4 rounded-full border-[3px] border-gold-500 bg-cream-50 lg:block"
                  />

                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: '0px 0px -20% 0px' }}
                    transition={{ duration: 0.5, delay: nodeDelay + 0.1 }}
                    className="font-mono text-xs font-semibold tracking-[0.16em] text-gold-600"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </motion.p>
                  <h3 className="mt-3 text-xl font-extrabold text-navy-950">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-navy-600">{description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
