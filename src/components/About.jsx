import { motion } from 'framer-motion'
import { Target, Eye, Heart } from 'lucide-react'

const values = [
  {
    title: 'Our Mission',
    description: 'To empower businesses with crystal-clear financial insights and strategic guidance that drive sustainable growth and lasting success across borders.',
    icon: Target,
  },
  {
    title: 'Our Vision',
    description: 'To be the most trusted financial partner for businesses operating between the UAE and India, setting the standard for excellence and integrity.',
    icon: Eye,
  },
  {
    title: 'Our Values',
    description: 'Integrity, innovation, and client success are at the heart of everything we do. We believe in building relationships, not just transactions.',
    icon: Heart,
  },
]

export default function About() {
  return (
    <section id="about" className="relative py-20 lg:py-28 bg-navy-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-navy-900/70 border border-navy-800 rounded-full text-xs font-semibold uppercase tracking-wider text-gold-500 mb-4">
            About Finova
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-navy-50 mb-6">
            Your Trusted{' '}
            <span className="gradient-text">Financial Partner</span>
          </h2>
          <p className="text-navy-400 text-lg leading-relaxed">
            With offices in Dubai and Mumbai, we bridge the gap between two of
            the world's most dynamic economies — delivering excellence across
            every time zone.
          </p>
        </motion.div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {values.map((value, i) => {
            const Icon = value.icon
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group relative p-8 bg-white/60 backdrop-blur-sm border border-navy-800 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-1"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gold-400/10 border border-gold-400/20 mb-6 group-hover:bg-gold-400/20 transition-all duration-300">
                  <Icon className="w-6 h-6 text-gold-500" />
                </div>
                <h3 className="text-xl font-semibold text-navy-50 mb-3 group-hover:text-gold-500 transition-colors duration-300">
                  {value.title}
                </h3>
                <p className="text-navy-400 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 lg:p-10 bg-navy-900 border border-navy-800 rounded-2xl"
        >
          {[
            { label: 'Offices', value: '3' },
            { label: 'Team Members', value: '50+' },
            { label: 'Years Combined Exp.', value: '100+' },
            { label: 'Client Retention', value: '98%' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl lg:text-3xl font-serif font-bold text-gold-500 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-navy-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
