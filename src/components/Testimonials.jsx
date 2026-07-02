import { motion } from 'framer-motion'

const testimonials = [
  ['Mariam Al Qasimi', 'Managing Director, Al Noor Trading', 'FINOVA cleaned up our monthly reporting and gave us a tax calendar the team actually follows.'],
  ['Arjun Menon', 'Founder, Meridian Buildworks', 'Their audit team was direct, thorough, and practical. We finished with better controls, not just signed statements.'],
  ['Nadia Fernandes', 'CFO, Blue Harbour Clinics', 'The advice is technical when it needs to be, but the recommendations are always clear enough for the board.'],
]

export default function Testimonials() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <p className="eyebrow">Client feedback</p>
          <h2 className="section-title">Trusted for work that needs care and precision.</h2>
          <p className="section-copy">Clients rely on FINOVA for technical finance work, practical communication, and dependable follow-through.</p>
        </motion.div>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.map(([name, role, content], index) => (
            <motion.figure key={name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.05 }} className="rounded-xl border border-navy-100 bg-cream-50 p-7">
              <blockquote className="text-base font-semibold leading-8 text-navy-900">"{content}"</blockquote>
              <figcaption className="mt-6 border-t border-navy-100 pt-5 text-sm leading-6 text-navy-600">
                <span className="font-extrabold text-navy-950">{name}</span>
                <br />
                {role}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
