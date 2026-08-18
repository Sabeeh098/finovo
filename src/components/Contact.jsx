import { useState } from 'react'
import { motion } from 'framer-motion'
import { Instagram, Mail, MapPin, Phone } from 'lucide-react'
import Reveal from './Reveal'

const contactRows = [
  {
    icon: Phone,
    label: 'Call us',
    values: [
      { text: '+971 54 446 9401', tag: 'UAE', href: 'tel:+971544469401' },
      { text: '+91 99461 87811', tag: 'India', href: 'tel:+919946187811' },
    ],
  },
  {
    icon: Mail,
    label: 'Email',
    values: [{ text: 'finovafinancialinnovation@gmail.com', href: 'mailto:finovafinancialinnovation@gmail.com' }],
  },
  {
    icon: Instagram,
    label: 'Instagram',
    values: [
      {
        text: 'finova__financial_innovation',
        href: 'https://www.instagram.com/finova__financial_innovation',
        external: true,
      },
    ],
  },
  { icon: MapPin, label: 'Our presence', values: [{ text: 'UAE | India' }] },
]

export default function Contact() {
  const [status, setStatus] = useState('idle')

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const email = form.elements.email.value.trim()
    const name = form.elements.name.value.trim()

    if (!name || !email || !email.includes('@')) {
      setStatus('error')
      return
    }

    setStatus('sent')
    form.reset()
  }

  return (
    <section id="contact" className="section-padding bg-navy-950 text-cream-50">
      <div className="container-custom">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">Contact</p>
            <Reveal className="text-3xl font-extrabold leading-tight tracking-normal text-cream-50 sm:text-4xl lg:text-5xl" text="Speak with a FINOVA advisor." />
            <p className="mt-5 max-w-xl text-base leading-7 text-navy-200 sm:text-lg">Tell us what you need reviewed. We will respond with the right next step for audit, tax, accounting, or advisory support.</p>
            <div className="mt-10 divide-y divide-white/10 border-t border-white/10">
              {contactRows.map((row) => (
                <div key={row.label} className="flex gap-4 py-5">
                  <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-gold-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                    <row.icon size={16} strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-300">
                      {row.label}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-7 gap-y-2">
                      {row.values.map((value) => {
                        const body = (
                          <>
                            <span className="break-words">{value.text}</span>
                            {value.tag && (
                              <span className="ml-2 rounded-full border border-white/15 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-navy-300">
                                {value.tag}
                              </span>
                            )}
                          </>
                        )

                        return value.href ? (
                          <a
                            key={value.text}
                            href={value.href}
                            {...(value.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                            className="focus-ring inline-flex items-center rounded text-sm font-semibold text-cream-50 transition-colors duration-300 hover:text-gold-300"
                          >
                            {body}
                          </a>
                        ) : (
                          <span key={value.text} className="inline-flex items-center text-sm font-semibold text-cream-50">
                            {body}
                          </span>
                        )
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.form initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.06 }} onSubmit={handleSubmit} noValidate className="rounded-2xl bg-cream-50 p-6 text-navy-950 shadow-lift ring-1 ring-white/10 lg:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" name="name" placeholder="Your name" />
              <Field label="Email address" name="email" type="email" placeholder="you@company.com" />
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Field label="Company" name="company" placeholder="Company name" />
              <label className="block">
                <span className="text-sm font-bold text-navy-800">Service needed</span>
                <select name="service" className="focus-ring mt-2 w-full rounded-md border border-navy-200 bg-white px-4 py-3 text-sm font-semibold text-navy-900">
                  <option>Audit and assurance</option>
                  <option>Tax planning and compliance</option>
                  <option>Accounting and bookkeeping</option>
                  <option>CFO advisory</option>
                  <option>Business setup and licensing</option>
                </select>
              </label>
            </div>
            <label className="mt-5 block">
              <span className="text-sm font-bold text-navy-800">Message</span>
              <textarea name="message" rows={5} placeholder="Briefly describe what you need." className="focus-ring mt-2 w-full resize-none rounded-md border border-navy-200 bg-white px-4 py-3 text-sm font-semibold text-navy-900 placeholder:text-navy-400" />
            </label>
            {status === 'error' && <p className="mt-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">Please add your name and a valid email address.</p>}
            {status === 'sent' && <p className="mt-4 rounded-md border border-gold-200 bg-gold-50 px-4 py-3 text-sm font-semibold text-gold-800">Thanks. Your enquiry is ready for follow-up.</p>}
            <button type="submit" className="focus-ring mt-6 w-full rounded-md bg-gold-500 px-6 py-4 text-sm font-extrabold text-navy-950 transition hover:bg-gold-400">
              Send enquiry
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

function Field({ label, name, type = 'text', placeholder }) {
  return (
    <label className="block">
      <span className="text-sm font-bold text-navy-800">{label}</span>
      <input name={name} type={type} placeholder={placeholder} className="focus-ring mt-2 w-full rounded-md border border-navy-200 bg-white px-4 py-3 text-sm font-semibold text-navy-900 placeholder:text-navy-400" />
    </label>
  )
}
