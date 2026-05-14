import { motion } from 'framer-motion'
import { ShieldCheck, Lightbulb, HandshakeIcon, Clock, TrendingUp, Users } from 'lucide-react'

const reasons = [
  {
    title: 'Dual Market Expertise',
    description: 'Deep knowledge of both UAE and Indian regulatory landscapes, enabling seamless cross-border financial management.',
    icon: Globe,
  },
  {
    title: 'Proactive Approach',
    description: 'We anticipate challenges before they arise, providing forward-thinking strategies that keep you ahead of regulatory changes.',
    icon: Lightbulb,
  },
  {
    title: 'Personalized Service',
    description: 'Every client receives a dedicated partner who understands their unique goals and crafts tailored solutions.',
    icon: HandshakeIcon,
  },
  {
    title: 'Timely Delivery',
    description: 'We respect your time. Our streamlined processes ensure deadlines are met without compromising on quality.',
    icon: Clock,
  },
  {
    title: 'Tech-Driven Insights',
    description: 'Leveraging modern tools and data analytics to deliver actionable insights and real-time financial visibility.',
    icon: TrendingUp,
  },
  {
    title: 'Trusted Advisors',
    description: 'With over 15 years of experience, our team brings unmatched integrity and expertise to every engagement.',
    icon: Users,
  },
]

function Globe(props) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  )
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const card = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
}

export default function WhyChooseUs() {
  return (
    <section className="relative py-20 lg:py-28 bg-navy-900">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 lg:mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-navy-800/70 border border-navy-700 rounded-full text-xs font-semibold uppercase tracking-wider text-gold-500 mb-4">
            Why Finova
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-navy-50 mb-6">
            Why Businesses{' '}
            <span className="gradient-text">Choose Us</span>
          </h2>
          <p className="text-navy-400 text-lg leading-relaxed">
            We are not just accountants — we are strategic partners in your
            growth. Here is what sets us apart.
          </p>
        </motion.div>
      </div>

      {/* Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reasons.map((reason) => {
            const Icon = reason.icon
            return (
              <motion.div
                key={reason.title}
                variants={card}
                className="group relative p-6 lg:p-8 bg-white/60 backdrop-blur-sm border border-navy-800 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-1"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold-400/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gold-400/10 border border-gold-400/20 mb-5 group-hover:bg-gold-400/20 group-hover:border-gold-400/30 transition-all duration-300">
                    <Icon className="w-5 h-5 text-gold-500" />
                  </div>
                  <h3 className="text-lg font-semibold text-navy-50 mb-3 group-hover:text-gold-500 transition-colors duration-300">
                    {reason.title}
                  </h3>
                  <p className="text-navy-400 text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
