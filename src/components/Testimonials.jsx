import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Al Maktoum',
    role: 'CEO, TechVentures UAE',
    content: 'Finova transformed our financial operations. Their dual-market expertise in UAE and India has been invaluable for our cross-border expansion.',
    rating: 5,
  },
  {
    name: 'Rajesh Patel',
    role: 'Founder, GreenBuild India',
    content: 'The team at Finova goes beyond numbers. They truly understand business strategy and have helped us optimize our tax position significantly.',
    rating: 5,
  },
  {
    name: 'Fatima Hussain',
    role: 'CFO, MedCore Group',
    content: 'Professional, responsive, and incredibly thorough. Finova handles our complex compliance needs across jurisdictions with remarkable ease.',
    rating: 5,
  },
]

export default function Testimonials() {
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
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-navy-50 mb-6">
            What Our{' '}
            <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-navy-400 text-lg leading-relaxed">
            Don't just take our word for it — hear from the businesses we have
            helped across the UAE and India.
          </p>
        </motion.div>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative p-6 lg:p-8 bg-white/60 backdrop-blur-sm border border-navy-800 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-1"
            >
              {/* Quote Icon */}
              <Quote className="w-8 h-8 text-gold-500/20 mb-4 group-hover:text-gold-500/30 transition-colors duration-300" />

              {/* Content */}
              <p className="text-navy-400 text-sm leading-relaxed mb-6">
                "{testimonial.content}"
              </p>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-4 h-4 fill-gold-400 text-gold-400"
                  />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold-400/20 border border-gold-400/30 flex items-center justify-center text-gold-500 text-sm font-bold">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="text-sm font-semibold text-navy-50">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-navy-400">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
