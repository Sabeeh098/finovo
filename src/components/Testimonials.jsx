import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Reveal from './Reveal'

const testimonials = [
  {
    name: 'Arjun Menon',
    role: 'Founder, Meridian Buildworks',
    quote: 'Their audit team was direct, thorough, and practical. We finished with better controls, not just signed statements.',
  },
  {
    name: 'Mariam Al Qasimi',
    role: 'Managing Director, Al Noor Trading',
    quote: 'FINOVA cleaned up our monthly reporting and gave us a tax calendar the team actually follows.',
  },
  {
    name: 'Nadia Fernandes',
    role: 'CFO, Blue Harbour Clinics',
    quote: 'The advice is technical when it needs to be, but the recommendations are always clear enough for the board.',
  },
]

const ROTATE_INTERVAL = 6000

function Monogram({ name, active = false }) {
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')

  return (
    <span
      aria-hidden="true"
      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-mono text-sm font-semibold transition duration-300 ${
        active ? 'bg-navy-950 text-cream-50' : 'bg-gold-50 text-gold-700 ring-1 ring-gold-200'
      }`}
    >
      {initials}
    </span>
  )
}

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (paused || reduce) return
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % testimonials.length)
    }, ROTATE_INTERVAL)
    return () => clearInterval(timer)
  }, [paused, reduce])

  const active = testimonials[index]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="lg:sticky lg:top-32 lg:self-start">
            <Reveal className="section-title" text="Trusted for work that needs care and precision." />
            <p className="section-copy">Feedback from founders, directors, and finance leads we work with across the UAE and India.</p>
          </motion.div>

          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            <span aria-hidden="true" className="block font-mono text-6xl leading-none text-gold-500">&ldquo;</span>

            <div aria-live="polite" className="relative mt-2 min-h-[13rem] sm:min-h-[10rem] lg:min-h-[11rem]">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={active.name}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -14 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <blockquote className="text-2xl font-bold leading-snug tracking-tight text-navy-950 sm:text-[1.7rem]">
                    {active.quote}
                  </blockquote>
                  <figcaption className="mt-6 text-sm leading-6">
                    <span className="block font-extrabold text-navy-950">{active.name}</span>
                    <span className="text-navy-600">{active.role}</span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="mt-10 flex flex-wrap gap-3 border-t border-navy-100 pt-8">
              {testimonials.map((item, itemIndex) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setIndex(itemIndex)}
                  aria-pressed={itemIndex === index}
                  aria-label={`Show testimonial from ${item.name}`}
                  className={`focus-ring flex items-center gap-3 rounded-full border py-1.5 pl-1.5 pr-5 transition duration-300 ${
                    itemIndex === index
                      ? 'border-gold-300 bg-gold-50'
                      : 'border-navy-100 bg-white opacity-70 hover:opacity-100'
                  }`}
                >
                  <Monogram name={item.name} active={itemIndex === index} />
                  <span className="text-sm font-bold text-navy-900">{item.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
