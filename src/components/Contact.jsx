import { useState } from 'react'
import { categories } from './Services'

const EMAIL = 'finovafinancialinnovation@gmail.com'

const contactRows = [
  {
    label: 'Phone',
    values: [
      { text: '+971 54 446 9401', note: 'UAE', href: 'tel:+971544469401' },
      { text: '+91 99461 87811', note: 'India', href: 'tel:+919946187811' },
      { text: '+971 58 879 8845', note: 'POS & software', href: 'tel:+971588798845' },
    ],
  },
  { label: 'Email', values: [{ text: EMAIL, href: `mailto:${EMAIL}` }] },
  {
    label: 'Instagram',
    values: [{ text: '@finova__financial_innovation', href: 'https://www.instagram.com/finova__financial_innovation', external: true }],
  },
  { label: 'Offices', values: [{ text: 'UAE and India' }] },
]

const inputClass =
  'mt-2 block h-12 w-full border-0 border-b-2 border-brand-navy/30 bg-transparent px-0 text-[17px] text-brand-navy placeholder:text-brand-navy/40 transition-colors duration-150 hover:border-brand-navy focus:border-brand-greenInk focus:outline-none focus:ring-0'

export default function Contact({ defaultService, tone = 'bg-brand-deep', lead = 'Tell us what you need reviewed. We reply with the right next step for audit, tax, accounting or advisory work.' }) {
  const [status, setStatus] = useState('idle')

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const field = (name) => form.elements[name].value.trim()

    if (!field('name') || !field('email').includes('@')) {
      setStatus('error')
      return
    }

    // No mail backend yet: hand the enquiry to the visitor's mail app, addressed to FINOVA
    const subject = `Enquiry: ${field('service')}`
    const body = [
      `Name: ${field('name')}`,
      `Email: ${field('email')}`,
      field('company') && `Company: ${field('company')}`,
      '',
      field('message'),
    ]
      .filter((line) => line !== false && line !== undefined)
      .join('\n')
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus('sent')
  }

  return (
    <section id="contact" className={`section-padding ${tone} text-brand-paper`}>
      <div className="container-custom grid gap-14 lg:grid-cols-[6fr_5fr] lg:gap-16">
        <div>
          <p className="kicker text-brand-green">Contact</p>
          <h2 className="type-poster mt-6 text-[clamp(64px,8vw,128px)]">Speak with a <span className="text-brand-green">FINOVA</span> advisor.</h2>
          <p className="mt-5 max-w-[32rem] text-[17px] leading-[1.65] text-brand-paper/75">
            {lead}
          </p>

          <dl className="mt-12 border-t border-brand-paper/15">
            {contactRows.map((row) => (
              <div key={row.label} className="grid grid-cols-[96px_1fr] gap-4 border-b border-brand-paper/15 py-4 text-[15px]">
                <dt className="text-brand-paper/50">{row.label}</dt>
                <dd className="flex min-w-0 flex-col gap-1">
                  {row.values.map((value) =>
                    value.href ? (
                      <a
                        key={value.text}
                        href={value.href}
                        {...(value.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="focus-ring w-fit break-all rounded tabular-nums text-brand-paper transition-colors duration-150 hover:text-brand-green"
                      >
                        {value.text}
                        {value.note && <span className="ml-2 text-brand-paper/50">{value.note}</span>}
                      </a>
                    ) : (
                      <span key={value.text}>{value.text}</span>
                    ),
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <form onSubmit={handleSubmit} noValidate className="self-start bg-brand-paper p-6 text-brand-navy shadow-[16px_16px_0_0_#5cae3e] sm:p-10">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name" name="name" placeholder="Your name" autoComplete="name" />
            <Field label="Email" name="email" type="email" placeholder="you@company.com" autoComplete="email" />
            <Field label="Company" name="company" placeholder="Company name" autoComplete="organization" />
            <label className="block">
              <span className="kicker text-[10px] text-brand-navy/70">Service</span>
              <select name="service" defaultValue={defaultService} className={`${inputClass} appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='16'%20height='16'%20fill='none'%20stroke='%230e2341'%20stroke-width='1.5'%3E%3Cpath%20d='m4%206%204%204%204-4'/%3E%3C/svg%3E")] bg-[position:right_0_center] bg-no-repeat pr-10`}>
                {categories.map((category) => (
                  <option key={category.id}>{category.label}</option>
                ))}
                <option>Not sure yet</option>
              </select>
            </label>
          </div>
          <label className="mt-5 block">
            <span className="kicker text-[10px] text-brand-navy/70">Message</span>
            <textarea
              name="message"
              rows={5}
              placeholder="What do you need reviewed, and by when"
              className={`${inputClass} h-auto resize-none border-2 px-3 py-3 leading-6`}
            />
          </label>
          {status === 'error' && <p className="mt-4 text-sm text-[#b42318]">Add your name and a valid email address</p>}
          {status === 'sent' && <p className="mt-4 text-sm text-brand-greenInk">Your mail app should open with the enquiry ready to send</p>}
          <button type="submit" className="focus-ring btn-block mt-8 w-full bg-brand-navy text-brand-paper hover:bg-brand-blue">
            Send enquiry
          </button>
        </form>
      </div>
    </section>
  )
}

function Field({ label, name, type = 'text', placeholder, autoComplete }) {
  return (
    <label className="block">
      <span className="kicker text-[10px] text-brand-navy/70">{label}</span>
      <input name={name} type={type} placeholder={placeholder} autoComplete={autoComplete} className={inputClass} />
    </label>
  )
}
