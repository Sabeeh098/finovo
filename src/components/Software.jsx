import { motion } from 'framer-motion'
import { ArrowUpRight, Phone } from 'lucide-react'
import { APPS_PATH, POS_PATH } from '../routes'

const spreads = [
  {
    kicker: 'POS billing & ERP',
    title: 'After the sale.',
    link: { href: POS_PATH, label: 'POS billing software' },
    image: '/brochure/pos-counter.jpg',
    alt: 'A shopkeeper beside a FINOVA POS terminal, cash drawer and receipt printer',
    items: [
      ['POS billing', 'Scan items, apply discounts and issue receipts. See what sold when you close the till.'],
      ['Inventory', 'Track stock across branches. Use purchasing and sales records to plan your next order.'],
      ['ERP & accounts', 'Bring purchases, expenses and sales into one place to review how each branch is doing.'],
    ],
  },
  {
    kicker: 'Custom software & mobile apps',
    title: 'Made to measure.',
    link: { href: APPS_PATH, label: 'Mobile app development' },
    image: '/brochure/custom-software.jpg',
    alt: 'A tailor measuring a phone showing a work orders app',
    items: [
      ['Custom software', 'Turn a paper form or spreadsheet into a tool that follows your own approval process.'],
      ['Mobile app development', 'End to end: we build your app, then publish it and make it live on the App Store and Google Play.'],
      ['CRM, web & mobile', 'Capture enquiries on your website, follow up in your CRM and update jobs from a mobile app.'],
      ['AI & machine learning', 'Our R&D work explores which tasks you could automate and what patterns your data can reveal.'],
    ],
  },
]

const expo = [0.16, 1, 0.3, 1]

// soft edges so the brochure renders melt into the section colour
const fade = 'linear-gradient(to right, transparent, #000 7%, #000 93%, transparent), linear-gradient(to bottom, transparent, #000 12%, #000 80%, transparent)'
const imageMask = {
  maskImage: fade,
  WebkitMaskImage: fade,
  maskComposite: 'intersect',
  WebkitMaskComposite: 'source-in',
}

function Spread({ spread, flip }) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-0">
      <motion.img
        src={spread.image}
        alt={spread.alt}
        loading="lazy"
        style={imageMask}
        initial={{ opacity: 0, scale: 1.04 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '0px 0px -20% 0px' }}
        transition={{ duration: 1.1, ease: expo }}
        className={`w-full lg:col-span-7 ${flip ? 'lg:order-2 lg:-mr-24' : 'lg:-ml-24'}`}
      />

      <div className={`lg:col-span-5 ${flip ? 'lg:order-1 lg:pr-12' : 'lg:pl-12'}`}>
        <p className="kicker text-brand-green">{spread.kicker}</p>
        <h3 className="type-poster mt-4 text-[clamp(52px,6vw,96px)]">{spread.title}</h3>
        <dl className="mt-10 border-t border-brand-paper/20">
          {spread.items.map(([name, detail]) => (
            <div key={name} className="border-b border-brand-paper/20 py-5">
              <dt className="text-[19px] font-semibold">{name}</dt>
              <dd className="mt-1.5 text-[16px] leading-[1.6] text-brand-paper/70">{detail}</dd>
            </div>
          ))}
        </dl>
        {spread.link && (
          <a href={spread.link.href} className="focus-ring kicker group mt-8 inline-flex items-center gap-2 border-b-2 border-brand-green pb-1 text-brand-green">
            {spread.link.label}
            <ArrowUpRight size={16} strokeWidth={2} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        )}
      </div>
    </div>
  )
}

export default function Software() {
  return (
    <section id="software" className="overflow-hidden bg-brand-studio py-24 text-brand-paper lg:py-36">
      <div className="container-custom">
        <p className="kicker flex items-center gap-3 text-brand-green">
          <span className="h-px w-10 bg-brand-green" />
          FINOVA Innovation · POS & software
        </p>
        <h2 className="type-poster mt-8 text-[clamp(64px,12vw,184px)]">
          Small receipt.
          <br />
          <span className="text-brand-paper/45">Big picture.</span>
        </h2>
        <p className="mt-8 max-w-[34rem] text-[20px] leading-[1.5] text-brand-paper/80">
          POS billing and custom software for neighbourhood shops and supermarkets.
        </p>

        <div className="mt-20 grid gap-24 lg:mt-24 lg:gap-32">
          {spreads.map((spread, index) => (
            <Spread key={spread.title} spread={spread} flip={index % 2 === 1} />
          ))}
        </div>

        {/* the brochure's back page, as a till receipt */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: 0 }}
          whileInView={{ opacity: 1, y: 0, rotate: -2 }}
          viewport={{ once: true, margin: '0px 0px -15% 0px' }}
          transition={{ duration: 0.9, ease: expo }}
          className="mx-auto mt-28 max-w-[720px] lg:mt-36"
        >
          <div
            className="bg-[#fbfaf6] px-8 pb-14 pt-10 text-brand-navy sm:px-12"
            style={{
              mask: 'conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) 50% / 22px 100%',
              WebkitMask: 'conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) 50% / 22px 100%',
            }}
          >
            <p className="kicker">FINOVA Innovation</p>
            <p className="type-poster mt-5 text-[clamp(56px,8vw,104px)]">
              Let’s talk <span className="text-brand-greenInk">shop.</span>
            </p>
            <p className="mt-6 max-w-[30rem] text-[17px] leading-[1.6] text-brand-navy/80">
              For five years, we’ve built software for the people behind the counter. Tell us one task that takes too much of your team’s time.
            </p>
            <div className="mt-8 flex flex-col gap-3 border-t border-dashed border-brand-navy/40 pt-6 font-mono text-[15px] sm:flex-row sm:gap-8">
              {[
                ['+971 58 879 8845', '+971588798845'],
                ['+971 54 446 9401', '+971544469401'],
              ].map(([label, number]) => (
                <a key={number} href={`tel:${number}`} className="focus-ring inline-flex items-center gap-2 tabular-nums transition-colors duration-150 hover:text-brand-greenInk">
                  <Phone size={15} strokeWidth={1.75} />
                  {label}
                </a>
              ))}
            </div>
            <div
              aria-hidden="true"
              className="mt-8 h-12 w-56"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, #0e2341 0 2px, transparent 2px 4px, #0e2341 4px 5px, transparent 5px 8px, #0e2341 8px 11px, transparent 11px 12px, #0e2341 12px 13px, transparent 13px 17px)',
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
