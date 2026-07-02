import { motion } from 'framer-motion'

const pillars = [
  ['Our Mission', 'To deliver high-quality, reliable financial services that ensure compliance and support business growth.'],
  ['Our Vision', 'To be a trusted financial partner known for professionalism, accuracy, and long-term value creation.'],
]

export default function About() {
  return (
    <section id="about" className="section-padding bg-cream-50">
      <div className="container-custom">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <p className="eyebrow">Who We Are</p>
            <h2 className="section-title">Finova is a professional services firm.</h2>
            <p className="section-copy">Offering accounting, auditing, tax, and advisory solutions to businesses in UAE and India.</p>
            <p className="mt-5 max-w-2xl text-base leading-7 text-navy-600">We help organizations maintain financial discipline, ensure compliance, and improve performance through structured financial management.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="premium-panel p-2">
            <img src="/finova-advisory-table.png" alt="Financial planning documents on a professional office desk" className="aspect-[16/10] w-full rounded-xl object-cover" />
          </motion.div>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {pillars.map(([title, body], index) => (
            <motion.article key={title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.05 }} className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
              <h3 className="text-lg font-extrabold text-navy-950">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-navy-600">{body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
