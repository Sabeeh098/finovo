import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'

const stats = [
  { value: 15, suffix: '+', label: 'Years of professional experience' },
  { value: 500, suffix: '+', label: 'Client engagements supported' },
  { value: 3, suffix: '', label: 'Regional offices and partner desks' },
  { text: 'UAE + India', label: 'Cross-border advisory focus' },
]

function CountUp({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reduce = useReducedMotion()
  const count = useMotionValue(value)
  const rounded = useTransform(count, (latest) => Math.round(latest).toLocaleString())

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      count.set(value)
      return
    }
    count.set(0)
    const controls = animate(count, value, { duration: 1.4, ease: [0.16, 1, 0.3, 1] })
    return () => controls.stop()
  }, [inView, reduce, value, count])

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  )
}

export default function Trust() {
  return (
    <section className="border-y border-navy-100 bg-white py-14">
      <div className="container-custom">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-navy-100">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="lg:px-10 lg:first:pl-0 lg:last:pr-0"
            >
              <div className="font-mono text-3xl font-semibold text-navy-950">
                {stat.text ? stat.text : <CountUp value={stat.value} suffix={stat.suffix} />}
              </div>
              <p className="mt-2 text-sm font-semibold leading-6 text-navy-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
