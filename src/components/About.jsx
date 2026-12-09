import TaxDemo from './demos/TaxDemo'
import Tick from './Tick'

const taxServices = [
  'VAT registration',
  'VAT return filing',
  'VAT accounting',
  'Corporate tax registration',
  'Corporate tax returns',
  'VAT record-keeping',
]

export default function About() {
  return (
    <section id="about" className="section-padding bg-brand-bone text-brand-navy">
      <div className="container-custom">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:gap-16">
          <div className="lg:pt-4">
            <p className="kicker text-brand-greenInk">About</p>
            <p className="mt-6 max-w-[22rem] text-[16px] leading-[1.65] text-brand-navy/75">
              Offering accounting, auditing, tax, and advisory solutions to businesses in UAE and India. We help organizations maintain financial discipline, ensure compliance, and improve performance through structured financial management.
            </p>
          </div>

          <div>
            <h2 className="type-poster text-[clamp(56px,9vw,148px)]">
              Finova is a
              <br />
              professional
              <br />
              <span className="text-brand-blue">services firm.</span>
            </h2>

            <div className="relative mt-14 overflow-hidden rounded-2xl bg-brand-navy px-6 py-10 text-brand-paper shadow-[0_30px_60px_-30px_rgba(9,26,49,0.45)] sm:px-10 lg:py-12">
              {/* faint ledger rules, as in the hero */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.07]"
                style={{ backgroundImage: 'repeating-linear-gradient(to bottom, transparent 0 39px, #f3efe6 39px 40px)' }}
              />
              <div className="relative grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12">
                <div>
                  <p className="kicker text-brand-green">UAE tax, handled</p>
                  <p className="type-poster mt-4 text-[clamp(40px,4.4vw,64px)]">
                    Prepared, checked
                    <span className="block text-brand-green">and filed.</span>
                  </p>
                  <ul className="mt-8 grid gap-x-8 border-t border-brand-paper/15 sm:grid-cols-2">
                    {taxServices.map((service) => (
                      <li key={service} className="flex items-center gap-3 border-b border-brand-paper/15 py-3.5 text-[15px] font-medium">
                        <Tick className="h-4 w-4 shrink-0 text-brand-green" />
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mx-auto w-full max-w-[380px]">
                  <TaxDemo />
                </div>
              </div>
            </div>

            <dl className="mt-12 grid border-t border-brand-navy/25 sm:grid-cols-2">
              <div className="border-brand-navy/25 py-8 sm:border-r sm:pr-10">
                <dt className="kicker text-brand-greenInk">Our mission</dt>
                <dd className="mt-4 text-[24px] font-medium leading-[1.3] tracking-[-0.01em]">
                  To deliver high-quality, reliable financial services that ensure compliance and support business growth.
                </dd>
              </div>
              <div className="border-t border-brand-navy/25 py-8 sm:border-t-0 sm:pl-10">
                <dt className="kicker text-brand-greenInk">Our vision</dt>
                <dd className="mt-4 text-[24px] font-medium leading-[1.3] tracking-[-0.01em]">
                  To be a trusted financial partner known for professionalism, accuracy, and long-term value creation.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
