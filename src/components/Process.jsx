import { motion } from 'framer-motion'

const steps = [
  ['Discovery', 'We review your structure, deadlines, records, systems, and current finance questions.'],
  ['Plan', 'We agree scope, owners, dates, deliverables, and the level of advisory support required.'],
  ['Execute', 'The team prepares the work, resolves queries, and runs senior review before delivery.'],
  ['Improve', 'Recurring work is refined each cycle so reporting, controls, and decisions get cleaner.'],
]

// each step sits one stair lower than the last
const stair = ['lg:mt-0', 'lg:mt-24', 'lg:mt-48', 'lg:mt-72']

export default function Process() {
  return (
    <section id="process" className="section-padding overflow-hidden bg-brand-paper text-brand-navy">
      <div className="container-custom">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <h2 className="type-poster text-[clamp(56px,8vw,128px)]">
            First review
            <br />
            <span className="text-brand-greenInk">to final advice.</span>
          </h2>
          <p className="max-w-[28rem] text-[17px] leading-[1.65] text-brand-navy/75 lg:pb-3">
            A clear engagement rhythm. The process is simple on purpose: understand the business, set the plan, complete the work, and keep improving.
          </p>
        </div>

        <ol className="mt-20 grid gap-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map(([title, description], index) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -15% 0px' }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={stair[index]}
            >
              <span className="type-poster type-outline block text-[140px] leading-[0.8]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="mt-6 border-t-[3px] border-brand-navy pt-5">
                <h3 className="type-wide text-[18px]">{title}</h3>
                <p className="mt-3 text-[16px] leading-[1.6] text-brand-navy/75">{description}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
