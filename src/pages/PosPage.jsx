import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Phone, Plus } from 'lucide-react'
import Contact from '../components/Contact'
import Tick from '../components/Tick'
import { APPS_PATH, POS_PATH, SITE_URL } from '../routes'

const expo = [0.16, 1, 0.3, 1]

const WHATSAPP_POS =
  'https://wa.me/971588798845?text=Hello%20FINOVA%2C%20I%27d%20like%20a%20demo%20of%20your%20POS%20billing%20software.'

const features = [
  {
    name: 'POS billing',
    body: 'Scan items, apply discounts and issue receipts. See what sold when you close the till.',
  },
  {
    name: 'Inventory',
    body: 'Track stock across branches. Use purchasing and sales records to plan your next order.',
  },
  {
    name: 'ERP & accounts',
    body: 'Bring purchases, expenses and sales into one place to review how each branch is doing.',
  },
]

const audiences = [
  ['Neighbourhood shops', 'Fast billing at the counter, and a clear view of what sold at the end of the day.'],
  ['Supermarkets', 'Groceries, fresh produce and packaged goods on one till, with stock you can plan from.'],
  ['Stores with several branches', 'Stock tracked across branches, and each branch reviewed in one place.'],
]

const accountingLink = [
  ['VAT registration & return filing', 'Complete VAT registration and filing support'],
  ['VAT accounting', 'Accurate VAT records and compliance management'],
  ['Accounting & bookkeeping', 'Accurate and organised financial records'],
  ['MIS reporting', 'Timely reports for better business decisions'],
]

export const faqs = [
  {
    q: 'Is FINOVA’s POS also accounting software for UAE businesses?',
    a: 'Yes. Alongside billing at the counter, it brings purchases, expenses and sales into one place through ERP and accounts, and tracks stock across branches. Because FINOVA is also an accounting firm, the same records can feed your VAT returns and books.',
  },
  {
    q: 'What does FINOVA’s POS billing software do?',
    a: 'It covers billing at the counter: scan items, apply discounts and issue receipts, then see what sold when you close the till. It also tracks inventory across branches and brings purchases, expenses and sales into one place through ERP and accounts.',
  },
  {
    q: 'Who is the POS software for?',
    a: 'It is built for neighbourhood shops and supermarkets in the UAE, including stores that run more than one branch.',
  },
  {
    q: 'Can it track stock across more than one branch?',
    a: 'Yes. Inventory is tracked across branches, and purchasing and sales records help you plan your next order.',
  },
  {
    q: 'Can the POS be adapted to how my shop works?',
    a: 'Yes. FINOVA also builds custom software, turning paper forms or spreadsheets into tools that follow your own approval process, along with CRM, web and mobile apps.',
  },
  {
    q: 'Can FINOVA also handle my VAT and accounts?',
    a: 'Yes. FINOVA is an accounting firm as well, offering UAE VAT registration and return filing, VAT accounting, bookkeeping and MIS reporting, so your till and your books can sit with one team.',
  },
  {
    q: 'How long has FINOVA been building software for shops?',
    a: 'For five years, FINOVA Innovation has built software for the people behind the counter.',
  },
  {
    q: 'How do I get a demo or a price?',
    a: 'Call or WhatsApp +971 58 879 8845, or send the enquiry form on this page. Tell us one task that takes too much of your team’s time, and we will show you how the POS handles it.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${POS_PATH}#service`,
      name: 'POS billing software for UAE shops and supermarkets',
      serviceType: 'POS billing software',
      description:
        'POS billing, inventory across branches, and ERP and accounts for neighbourhood shops and supermarkets in the UAE, built by FINOVA Innovation.',
      url: `${SITE_URL}${POS_PATH}`,
      areaServed: { '@type': 'Country', name: 'United Arab Emirates' },
      audience: { '@type': 'BusinessAudience', audienceType: 'Neighbourhood shops and supermarkets' },
      provider: {
        '@type': 'Organization',
        name: 'FINOVA Innovation',
        url: SITE_URL,
        telephone: '+971588798845',
        email: 'finovafinancialinnovation@gmail.com',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'POS and retail software',
        itemListElement: features.map((feature) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: feature.name, description: feature.body },
        })),
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'POS software UAE', item: `${SITE_URL}${POS_PATH}` },
      ],
    },
  ],
}

const fadeSides = {
  maskImage: 'linear-gradient(to right, transparent, #000 6%, #000 94%, transparent), linear-gradient(to bottom, #000 85%, transparent)',
  WebkitMaskImage: 'linear-gradient(to right, transparent, #000 6%, #000 94%, transparent), linear-gradient(to bottom, #000 85%, transparent)',
  maskComposite: 'intersect',
  WebkitMaskComposite: 'source-in',
}

export default function PosPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* ---------- hero ---------- */}
      <section id="hero" className="relative overflow-x-clip bg-[#042b5e] pt-[104px] text-brand-paper">
        <div className="container-custom relative pb-16 pt-10 lg:pt-14">
          <nav aria-label="Breadcrumb" className="text-[13px] text-brand-paper/60">
            <ol className="flex items-center gap-2">
              <li><a href="/" className="focus-ring transition-colors duration-150 hover:text-brand-green">Home</a></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-brand-paper/90">POS software UAE</li>
            </ol>
          </nav>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-6">
              <p className="kicker flex items-center gap-3 text-brand-green">
                <span className="h-px w-10 bg-brand-green" />
                FINOVA Innovation
              </p>
              <h1 className="type-poster mt-6 text-[clamp(56px,7.4vw,120px)]">
                POS billing software
                <span className="block text-brand-green">for UAE shops and supermarkets.</span>
              </h1>
              <p className="mt-8 max-w-[34rem] text-[19px] leading-[1.6] text-brand-paper/80">
                Scan items, apply discounts and issue receipts, then see what sold when you close the till. Stock and accounts sit in the same place, so every branch is easy to review.
              </p>
              <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                <a href="#contact" className="focus-ring btn-block group">
                  Book a POS demo
                  <ArrowDownRight size={18} strokeWidth={2} className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
                <a href={WHATSAPP_POS} target="_blank" rel="noopener noreferrer" className="focus-ring group inline-flex items-center gap-3 text-[15px]">
                  <Phone size={16} strokeWidth={1.75} className="text-brand-green" />
                  <span className="border-b border-brand-paper/30 pb-0.5 tabular-nums transition-colors duration-200 group-hover:border-brand-green">
                    WhatsApp +971 58 879 8845
                  </span>
                </a>
              </div>
            </div>

            <motion.img
              src="/brochure/grocery-pos.jpg"
              alt="Supermarket POS billing screen with groceries in the basket, cash drawer and receipt printer, beside a shopkeeper"
              width="1600"
              height="1239"
              fetchpriority="high"
              style={fadeSides}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: expo }}
              className="w-full lg:col-span-6 lg:-mr-16 lg:w-[calc(100%+4rem)]"
            />
          </div>
        </div>
      </section>

      {/* ---------- what it does ---------- */}
      <section className="section-padding bg-brand-paper">
        <div className="container-custom">
          <p className="kicker text-brand-greenInk">POS billing &amp; ERP</p>
          <h2 className="type-poster mt-4 text-[clamp(56px,8vw,128px)]">After the sale.</h2>
          <div className="mt-16 grid border-t-[3px] border-brand-navy lg:grid-cols-3">
            {features.map((feature, index) => (
              <div key={feature.name} className={`py-10 lg:px-10 lg:first:pl-0 ${index > 0 ? 'border-t border-brand-navy/20 lg:border-l-2 lg:border-t-0 lg:border-brand-navy' : ''}`}>
                <span className="type-poster type-outline block text-[96px] leading-[0.8]">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="mt-8 text-[28px] font-semibold leading-tight">{feature.name}</h3>
                <p className="mt-3 text-[17px] leading-[1.6] text-brand-navy/75">{feature.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- the angle only an accounting firm has ---------- */}
      <section className="section-padding bg-brand-green">
        <div className="container-custom grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="kicker">Built by an accounting firm</p>
            <h2 className="type-poster mt-5 text-[clamp(52px,6.6vw,108px)]">
              Your till and your books,
              <span className="block text-brand-paper">one team.</span>
            </h2>
            <p className="mt-8 max-w-[32rem] text-[18px] leading-[1.6]">
              FINOVA is also a chartered accounting practice. The sales your POS records can feed straight into the VAT returns, books and management reports our team prepares for you.
            </p>
            <a href="/#services" className="focus-ring kicker group mt-10 inline-flex items-center gap-2 border-b-2 border-brand-navy pb-1">
              All accounting services
              <ArrowUpRight size={16} strokeWidth={2} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
          <ul className="grid gap-px self-end bg-brand-navy sm:grid-cols-2 lg:col-span-6">
            {accountingLink.map(([name, detail]) => (
              <li key={name} className="bg-brand-green p-6 sm:p-8">
                <Tick className="h-7 w-7 text-brand-navy" />
                <p className="mt-5 text-[19px] font-semibold leading-snug">{name}</p>
                <p className="mt-2 text-[15px] leading-snug text-brand-navy/80">{detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- who it's for ---------- */}
      <section className="section-padding bg-brand-bone">
        <div className="container-custom">
          <h2 className="type-poster text-[clamp(52px,7vw,112px)]">Made for the counter.</h2>
          <ol className="mt-14 border-t-[3px] border-brand-navy">
            {audiences.map(([name, detail], index) => (
              <li key={name} className="grid gap-3 border-b border-brand-navy/25 py-8 md:grid-cols-[80px_minmax(0,5fr)_minmax(0,6fr)] md:items-baseline md:gap-8">
                <span className="font-mono text-sm tabular-nums text-brand-navy/50">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="type-poster text-[clamp(36px,4.4vw,64px)]">{name}</h3>
                <p className="text-[17px] leading-[1.6] text-brand-navy/75">{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- custom software ---------- */}
      <section className="bg-brand-studio py-20 text-brand-paper lg:py-28">
        <div className="container-custom grid items-end gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="kicker text-brand-green">Custom software &amp; mobile apps</p>
            <h2 className="type-poster mt-4 text-[clamp(52px,6vw,96px)]">Made to measure.</h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[18px] leading-[1.6] text-brand-paper/80">
              Need something the POS doesn’t do? We turn paper forms and spreadsheets into tools that follow your own process, and build mobile apps all the way to the App Store and Google Play.
            </p>
            <a href={APPS_PATH} className="focus-ring kicker group mt-8 inline-flex items-center gap-2 border-b-2 border-brand-green pb-1 text-brand-green">
              Mobile app development
              <ArrowUpRight size={16} strokeWidth={2} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="section-padding bg-brand-paper">
        <div className="container-custom grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="type-poster text-[clamp(52px,6vw,96px)]">Questions shop owners ask.</h2>
          </div>
          <div className="border-t-[3px] border-brand-navy lg:col-span-8">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group border-b border-brand-navy/25">
                <summary className="focus-ring flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-[20px] font-semibold leading-snug marker:content-none [&::-webkit-details-marker]:hidden">
                  <h3>{q}</h3>
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center border-2 border-brand-navy transition-colors duration-200 group-open:border-brand-greenInk group-open:text-brand-greenInk">
                    <Plus size={16} strokeWidth={2} className="transition-transform duration-300 group-open:rotate-45" />
                  </span>
                </summary>
                <p className="max-w-[44rem] pb-7 text-[17px] leading-[1.65] text-brand-navy/80">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Contact
        defaultService="POS billing & ERP"
        lead="Tell us one task that takes too much of your team’s time. We’ll show you how the POS handles it, and what it would take to set up in your shop."
      />
    </>
  )
}
