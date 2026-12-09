import { Plus } from 'lucide-react'
import { SITE_URL, POS_PATH, APPS_PATH } from '../routes'

// Questions written the way business owners search for them. UAE tax figures
// follow the Federal Tax Authority's published thresholds and rates.
export const homeFaqs = [
  {
    q: 'How do I choose the best accounting firm in the UAE for my business?',
    a: 'Look for a firm that covers bookkeeping, VAT, corporate tax and audit under one roof, knows the UAE rules for your sector, and reports to you on a fixed calendar. FINOVA offers accounting and bookkeeping, internal audit, UAE VAT and corporate tax, and business advisory for companies across the UAE and India.',
  },
  {
    q: 'What accounting services does FINOVA offer in Dubai and the UAE?',
    a: 'Accounting and bookkeeping, MIS and management reporting, part-time accountant services, internal and external audit support, VAT registration and return filing, VAT accounting, corporate tax registration and filing, compliance and risk reviews, and business advisory.',
  },
  {
    q: 'When does a business need to register for VAT in the UAE?',
    a: 'Registration is mandatory when taxable supplies and imports exceed AED 375,000 in the last 12 months, or are expected to in the next 30 days. Businesses above AED 187,500 can register voluntarily. The standard VAT rate is 5%. FINOVA handles VAT registration, returns and VAT accounting.',
  },
  {
    q: 'How does UAE corporate tax work, and can FINOVA file it for me?',
    a: 'UAE corporate tax is 0% on taxable income up to AED 375,000 and 9% above it. Businesses must register with the Federal Tax Authority and file a return within nine months of the end of their financial year. FINOVA prepares the registration, the return and the books behind it.',
  },
  {
    q: 'What is the best accounting software for a shop or supermarket in the UAE?',
    a: 'The right software keeps billing, stock and accounts in one place, so your VAT returns come straight from your sales. FINOVA’s POS billing software does that for shops and supermarkets in the UAE, with inventory across branches and ERP and accounts built in.',
    link: { href: POS_PATH, label: 'See the POS and accounting software' },
  },
  {
    q: 'Do you work with businesses in India as well as the UAE?',
    a: 'Yes. FINOVA supports businesses in both the UAE and India, including groups with cross-border operations that need accounting, tax and advisory across both countries.',
  },
  {
    q: 'Can FINOVA build a custom app or software for my business?',
    a: 'Yes. FINOVA builds custom software, CRM and web apps, and mobile apps, and publishes mobile apps live on the App Store and Google Play.',
    link: { href: APPS_PATH, label: 'See mobile app development' },
  },
]

export const homeFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/#faq`,
  mainEntity: homeFaqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

export default function Faq() {
  return (
    <section id="faq" className="section-padding bg-brand-paper text-brand-navy">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }} />
      <div className="container-custom grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="kicker text-brand-greenInk">Questions</p>
          <h2 className="type-poster mt-6 text-[clamp(52px,6vw,96px)]">What business owners ask us.</h2>
          <p className="mt-6 max-w-[22rem] text-[16px] leading-[1.65] text-brand-navy/75">
            Accounting, VAT and corporate tax in the UAE, answered plainly.
          </p>
        </div>
        <div className="border-t-[3px] border-brand-navy lg:col-span-8">
          {homeFaqs.map(({ q, a, link }) => (
            <details key={q} className="group border-b border-brand-navy/25">
              <summary className="focus-ring flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-[20px] font-semibold leading-snug marker:content-none [&::-webkit-details-marker]:hidden">
                <h3>{q}</h3>
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-brand-navy transition-colors duration-200 group-open:border-brand-greenInk group-open:text-brand-greenInk">
                  <Plus size={16} strokeWidth={2} className="transition-transform duration-300 group-open:rotate-45" />
                </span>
              </summary>
              <div className="max-w-[44rem] pb-7">
                <p className="text-[17px] leading-[1.65] text-brand-navy/80">{a}</p>
                {link && (
                  <a href={link.href} className="focus-ring mt-4 inline-block border-b-2 border-brand-greenInk pb-0.5 text-[15px] font-semibold text-brand-navy">
                    {link.label}
                  </a>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
