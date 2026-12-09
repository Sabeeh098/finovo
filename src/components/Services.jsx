import { useState } from 'react'
import { ArrowUpRight, Plus } from 'lucide-react'

export const categories = [
  {
    id: 'accounting',
    label: 'Accounting & reporting',
    summary: 'Books that stay current, and reports your management team can act on.',
    items: [
      { name: 'Accounting & bookkeeping', detail: 'Accurate and organised financial records' },
      { name: 'MIS reporting', detail: 'Timely reports for better business decisions' },
      { name: 'Part-time accounting', detail: 'Flexible and cost-effective accounting support' },
      { name: 'Financial services', detail: 'Financial solutions tailored to business needs' },
    ],
  },
  {
    id: 'audit',
    label: 'Audit & assurance',
    summary: 'Independent review of controls, records and tax positions.',
    items: [
      { name: 'Internal audit', detail: 'Identify risks and improve internal controls' },
      { name: 'Corporate tax audit', detail: 'Review tax records and ensure corporate tax compliance' },
    ],
  },
  {
    id: 'tax',
    label: 'UAE tax',
    summary: 'Registration, filing and record-keeping under UAE VAT rules.',
    items: [
      { name: 'VAT registration & return filing', detail: 'Complete VAT registration and filing support' },
      { name: 'VAT accounting', detail: 'Accurate VAT records and compliance management' },
    ],
  },
  {
    id: 'advisory',
    label: 'Business & advisory',
    summary: 'From company formation to the numbers behind your next decision.',
    items: [
      { name: 'Company registration', detail: 'Complete support for business setup and registration' },
      { name: 'Business set-up & support', detail: 'Assistance for smooth establishment and operations' },
      { name: 'Budgeting & forecasting', detail: 'Plan finances, manage costs and support growth' },
      { name: 'Business advisory', detail: 'Practical guidance for better business decisions' },
    ],
  },
  {
    id: 'compliance',
    label: 'Compliance & risk',
    summary: 'Regulatory obligations handled before they become findings.',
    items: [{ name: 'Anti-money laundering (AML)', detail: 'Support for AML compliance and risk management' }],
  },
  {
    id: 'investment',
    label: 'Investment & risk',
    summary: 'Know what your portfolio earned, and what it exposed you to.',
    items: [{ name: 'Investment performance analysis & risk reporting', detail: 'Track investment performance and assess financial risks' }],
  },
  {
    id: 'pos',
    label: 'POS billing & ERP',
    summary: 'POS billing for neighbourhood shops and supermarkets, connected to stock and accounts.',
    items: [
      { name: 'POS billing', detail: 'Scan items, apply discounts and issue receipts. See what sold when you close the till' },
      { name: 'Inventory', detail: 'Track stock across branches. Use purchasing and sales records to plan your next order' },
      { name: 'ERP & accounts', detail: 'Bring purchases, expenses and sales into one place to review how each branch is doing' },
    ],
  },
  {
    id: 'software',
    label: 'Custom software & apps',
    summary: 'Software made to measure, and mobile apps taken all the way to the App Store and Google Play.',
    items: [
      { name: 'Custom software', detail: 'Turn a paper form or spreadsheet into a tool that follows your own approval process' },
      { name: 'Mobile app development', detail: 'End to end: we build your app, publish it and make it live on the App Store and Google Play' },
      { name: 'CRM, web & mobile', detail: 'Capture enquiries on your website, follow up in your CRM and update jobs from a mobile app' },
      { name: 'AI & machine learning', detail: 'Our R&D work explores which tasks you could automate and what patterns your data can reveal' },
    ],
  },
]

export default function Services() {
  const [open, setOpen] = useState('accounting')

  return (
    <section id="services" className="section-padding bg-brand-paper text-brand-navy">
      <div className="container-custom">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <h2 className="type-poster text-[clamp(56px,8vw,128px)]">
            Eight desks.
            <br />
            <span className="text-brand-blue">One finance function.</span>
          </h2>
          <a href="#contact" className="focus-ring kicker group inline-flex items-center gap-2 border-b-2 border-brand-navy pb-1 text-brand-navy">
            Talk to a desk
            <ArrowUpRight size={16} strokeWidth={2} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <ol className="mt-16 border-t-[3px] border-brand-navy lg:mt-20">
          {categories.map((category, index) => {
            const isOpen = open === category.id
            return (
              <li key={category.id} className={`border-b border-brand-navy/25 transition-colors duration-300 ${isOpen ? 'bg-brand-navy text-brand-paper' : ''}`}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : category.id)}
                  aria-expanded={isOpen}
                  className="focus-ring group grid w-full grid-cols-[48px_1fr_40px] items-center gap-4 px-0 py-5 text-left sm:grid-cols-[80px_1fr_48px] lg:px-6"
                >
                  <span className={`font-mono text-sm tabular-nums ${isOpen ? 'text-brand-green' : 'text-brand-navy/50'} pl-2 lg:pl-0`}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className={`type-poster text-[clamp(36px,5.4vw,84px)] transition-transform duration-300 ease-out ${isOpen ? '' : 'group-hover:translate-x-3'}`}>
                    {category.label}
                  </span>
                  <span className={`grid h-10 w-10 place-items-center border-2 transition-colors duration-300 ${isOpen ? 'border-brand-green text-brand-green' : 'border-brand-navy'}`}>
                    <Plus size={18} strokeWidth={2} className={`transition-transform duration-300 ease-out ${isOpen ? 'rotate-45' : ''}`} />
                  </span>
                </button>

                <div className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <div className="grid gap-10 px-2 pb-10 pt-2 sm:pl-[96px] lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:px-6 lg:pl-[104px]">
                      <p className="max-w-[24rem] text-[20px] leading-[1.5] text-brand-paper/85">{category.summary}</p>
                      <ul className="grid gap-px bg-brand-paper/15 sm:grid-cols-2">
                        {category.items.map((item) => (
                          <li key={item.name} className="bg-brand-navy p-5">
                            <p className="text-[17px] font-semibold leading-snug">{item.name}</p>
                            <p className="mt-2 text-[15px] leading-snug text-brand-paper/65">{item.detail}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
