import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Phone, Plus } from 'lucide-react'
import Contact from '../components/Contact'
import Tick from '../components/Tick'
import { APPS_PATH, POS_PATH, SITE_URL } from '../routes'

const expo = [0.16, 1, 0.3, 1]

// the illustrations are drawn on this navy; every dark section on the page uses it
const INK = 'bg-[#09214a]'

const WHATSAPP_APPS =
  'https://wa.me/971588798845?text=Hello%20FINOVA%2C%20I%27d%20like%20to%20talk%20about%20building%20a%20mobile%20app.'

// the whole route, from first conversation to a live store listing
const steps = [
  ['Plan', 'We start from the job your app has to do, who will use it and what it needs on day one.'],
  ['Design', 'Screens are laid out around that job, so the people using the app reach what they need quickly.'],
  ['Build', 'We develop the app, and connect it to your website, CRM or the systems you already run.'],
  ['Test', 'Every screen and flow is checked on real phones before anything goes out.'],
  ['Publish', 'We prepare the store listings and submit the app to the App Store and Google Play.'],
  ['Live', 'Your app is live and downloadable on both stores, under your business name.'],
]

const stores = [
  ['App Store', 'iPhone and iPad'],
  ['Google Play', 'Android phones and tablets'],
]

const builds = [
  ['Custom software', 'Turn a paper form or spreadsheet into a tool that follows your own approval process.'],
  ['CRM, web & mobile', 'Capture enquiries on your website, follow up in your CRM and update jobs from a mobile app.'],
  ['AI & machine learning', 'Our R&D work explores which tasks you could automate and what patterns your data can reveal.'],
]

export const faqs = [
  {
    q: 'Does FINOVA handle mobile app development end to end?',
    a: 'Yes. We plan, design, build and test your app, then publish it and make it live on the App Store and Google Play. You deal with one team from the first conversation to the live listing.',
  },
  {
    q: 'Will you publish my app on the App Store and Google Play?',
    a: 'Yes. We prepare the store listings and handle the submission to both stores, so your app goes live for iPhone and Android users.',
  },
  {
    q: 'Can the app connect to my website, CRM or other systems?',
    a: 'Yes. FINOVA builds custom software, CRM and web apps as well, so your mobile app can capture enquiries, update jobs and work with the tools your team already uses.',
  },
  {
    q: 'Do you build custom software as well as mobile apps?',
    a: 'Yes. We turn paper forms and spreadsheets into tools that follow your own approval process, and we build POS billing software for shops and supermarkets.',
  },
  {
    q: 'Who are your apps for?',
    a: 'Businesses in the UAE that want an app of their own, for their customers or their staff, without managing several suppliers to get it built and published.',
  },
  {
    q: 'How do I start, and how much will it cost?',
    a: 'Call or WhatsApp +971 58 879 8845, or send the enquiry form on this page. Tell us what the app needs to do, and we will come back with a plan and a quote for your project.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${APPS_PATH}#service`,
      name: 'Mobile app development in the UAE, end to end',
      serviceType: 'Mobile app development',
      description:
        'End-to-end mobile app development for UAE businesses: planning, design, development and testing, then publishing on the App Store and Google Play. Built by FINOVA Innovation.',
      url: `${SITE_URL}${APPS_PATH}`,
      areaServed: { '@type': 'Country', name: 'United Arab Emirates' },
      provider: {
        '@type': 'Organization',
        name: 'FINOVA Innovation',
        url: SITE_URL,
        telephone: '+971588798845',
        email: 'finovafinancialinnovation@gmail.com',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Mobile app development',
        itemListElement: steps.map(([name, description]) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name, description },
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
        { '@type': 'ListItem', position: 2, name: 'Mobile app development UAE', item: `${SITE_URL}${APPS_PATH}` },
      ],
    },
  ],
}

const heroFade = 'linear-gradient(to right, transparent, #000 12%), linear-gradient(to bottom, transparent, #000 10%)'
const heroMask = {
  maskImage: heroFade,
  WebkitMaskImage: heroFade,
  maskComposite: 'intersect',
  WebkitMaskComposite: 'source-in',
}


export default function AppsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* ---------- hero: the illustration is a full-width banner, text sits on its empty left side ---------- */}
      <section id="hero" className={`relative overflow-hidden ${INK} pt-[104px] text-brand-paper lg:min-h-[min(calc(104px+53vw),1016px)]`}>
        <div className="container-custom relative z-10 pt-10 lg:pb-24 lg:pt-14">
          <nav aria-label="Breadcrumb" className="text-[13px] text-brand-paper/60">
            <ol className="flex items-center gap-2">
              <li><a href="/" className="focus-ring transition-colors duration-150 hover:text-brand-green">Home</a></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-brand-paper/90">Mobile app development UAE</li>
            </ol>
          </nav>

          <div className="mt-10 lg:max-w-[min(40rem,44vw)]">
            <p className="kicker flex items-center gap-3 text-brand-green">
              <span className="h-px w-10 bg-brand-green" />
              FINOVA Innovation
            </p>
            <h1 className="type-poster mt-6 text-[clamp(56px,7.4vw,120px)]">
              Mobile app development
              <span className="block text-brand-green">from idea to live on the stores.</span>
            </h1>
            <p className="mt-8 max-w-[34rem] text-[19px] leading-[1.6] text-brand-paper/80">
              We build your app, then publish it and make it live on the App Store and Google Play. One team from the first conversation to the live listing.
            </p>
            <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <a href="#contact" className="focus-ring btn-block group">
                Talk about your app
                <ArrowDownRight size={18} strokeWidth={2} className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a href={WHATSAPP_APPS} target="_blank" rel="noopener noreferrer" className="focus-ring group inline-flex items-center gap-3 text-[15px]">
                <Phone size={16} strokeWidth={1.75} className="text-brand-green" />
                <span className="border-b border-brand-paper/30 pb-0.5 tabular-nums transition-colors duration-200 group-hover:border-brand-green">
                  WhatsApp +971 58 879 8845
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* phones: the right half of the banner, under the text. Desktop: the whole banner, anchored bottom right */}
        <motion.img
          src="/brochure/app-hero.jpg"
          alt="A developer holding a phone toward the viewer as a new app snaps into place, with a lightbulb idea leading to the screen"
          width="1586"
          height="912"
          fetchpriority="high"
          style={heroMask}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.1, delay: 0.15, ease: expo }}
          className="relative mt-6 ml-[-78%] block w-[178%] max-w-none lg:absolute lg:bottom-0 lg:right-0 lg:m-0 lg:w-[min(1586px,92vw)]"
        />
      </section>

      {/* ---------- end to end ---------- */}
      <section className="section-padding bg-brand-paper">
        <div className="container-custom">
          <p className="kicker text-brand-greenInk">Full service</p>
          <h2 className="type-poster mt-4 text-[clamp(56px,8vw,128px)]">
            End to end.
            <span className="block text-brand-blue">Nothing handed off.</span>
          </h2>
          <ol className="mt-16 grid gap-px border-t-[3px] border-brand-navy bg-brand-navy/20 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map(([name, body], index) => {
              const last = index === steps.length - 1
              return (
                <li key={name} className={`p-8 lg:p-10 ${last ? 'bg-brand-green' : 'bg-brand-paper'}`}>
                  <span className={`type-poster block text-[96px] leading-[0.8] ${last ? '' : 'type-outline'}`}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-8 text-[28px] font-semibold leading-tight">{name}</h3>
                  <p className={`mt-3 max-w-[24rem] text-[17px] leading-[1.6] ${last ? 'text-brand-navy' : 'text-brand-navy/75'}`}>{body}</p>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      {/* ---------- both stores: banner illustration, text on its empty left side ---------- */}
      <section className={`relative overflow-hidden ${INK} text-brand-paper lg:min-h-[min(53vw,860px)]`}>
        <div className="container-custom relative z-10 pb-6 pt-24 lg:py-32">
          <div className="lg:max-w-[min(36rem,40vw)]">
            <p className="kicker text-brand-green">Publishing</p>
            <h2 className="type-poster mt-5 text-[clamp(52px,6.6vw,108px)]">
              Live on
              <span className="block text-brand-green">both stores.</span>
            </h2>
            <p className="mt-8 max-w-[32rem] text-[18px] leading-[1.65] text-brand-paper/80">
              Getting an app built is half the work. We take care of the store listings and the submission, and stay with it until your app is live for customers to download.
            </p>
            <ul className="mt-10 grid border-t border-brand-paper/25 sm:grid-cols-2">
              {stores.map(([name, detail]) => (
                <li key={name} className="py-6 pr-6 sm:[&:nth-child(2)]:border-l sm:[&:nth-child(2)]:border-brand-paper/25 sm:[&:nth-child(2)]:pl-6">
                  <Tick className="h-6 w-6 text-brand-green" />
                  <p className="type-poster mt-4 text-[clamp(32px,3vw,44px)]">{name}</p>
                  <p className="mt-2 text-[15px] leading-snug text-brand-paper/70">{detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <img
          src="/brochure/app-launch.jpg"
          alt="A woman pressing a green launch button as two phones with the same app show a check mark and download arrows"
          loading="lazy"
          width="1586"
          height="918"
          style={heroMask}
          className="relative ml-[-60%] block w-[160%] max-w-none lg:absolute lg:bottom-0 lg:right-0 lg:m-0 lg:w-[min(1586px,92vw)]"
        />
      </section>

      {/* ---------- what else we build ---------- */}
      <section className="section-padding bg-brand-bone">
        <div className="container-custom">
          <h2 className="type-poster text-[clamp(52px,7vw,112px)]">More than the app.</h2>
          <ol className="mt-14 border-t-[3px] border-brand-navy">
            {[...builds, ['POS billing', 'Billing, inventory and accounts for shops and supermarkets.']].map(([name, detail], index) => (
              <li key={name} className="grid gap-3 border-b border-brand-navy/25 py-8 md:grid-cols-[80px_minmax(0,5fr)_minmax(0,6fr)] md:items-baseline md:gap-8">
                <span className="font-mono text-sm tabular-nums text-brand-navy/50">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="type-poster text-[clamp(36px,4.4vw,64px)]">{name}</h3>
                <p className="text-[17px] leading-[1.6] text-brand-navy/75">
                  {detail}
                  {name === 'POS billing' && (
                    <>
                      {' '}
                      <a href={POS_PATH} className="focus-ring group inline-flex items-center gap-1 border-b-2 border-brand-greenInk font-semibold text-brand-greenInk">
                        POS software
                        <ArrowUpRight size={15} strokeWidth={2} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </>
                  )}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-12 max-w-[44rem] text-[18px] leading-[1.6]">
            For five years, FINOVA Innovation has built software for the people behind the counter. And because FINOVA is an accounting firm too, the numbers your app collects can land with the team that keeps your books.
          </p>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="section-padding bg-brand-paper">
        <div className="container-custom grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="type-poster text-[clamp(52px,6vw,96px)]">Questions about your app.</h2>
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
        tone={INK}
        defaultService="Custom software & apps"
        lead="Tell us what your app needs to do and who will use it. We’ll come back with a plan, from the first build to the day it goes live on the App Store and Google Play."
      />
    </>
  )
}
