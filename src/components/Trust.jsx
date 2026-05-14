import { motion } from 'framer-motion'
import { Building2, Globe2, Award, ShieldCheck } from 'lucide-react'

const stats = [
  { label: 'Years of Excellence', value: '15+', icon: Award },
  { label: 'Clients Served', value: '500+', icon: Building2 },
  { label: 'Countries', value: '12+', icon: Globe2 },
  { label: 'Compliance Rate', value: '99.8%', icon: ShieldCheck },
]

export default function Trust() {
  return (
    <section className="relative py-16 bg-navy-900 border-y border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gold-400/10 border border-gold-400/20 mb-4 group-hover:bg-gold-400/20 transition-colors duration-300">
                  <Icon className="w-5 h-5 text-gold-500" />
                </div>
                <div className="text-3xl lg:text-4xl font-serif font-bold text-navy-50 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-navy-400 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
