import TaxDemo from './demos/TaxDemo'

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

            <div className="relative mt-14">
              <figure className="relative overflow-hidden rounded-2xl bg-brand-navy shadow-[0_30px_60px_-30px_rgba(9,26,49,0.45)]">
                <img
                  src="/finova-advisory-table.png"
                  alt="An advisory desk with financial reports, a calculator and a laptop, overlooking the Dubai skyline"
                  width="1586"
                  height="992"
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover object-[30%_40%]"
                />
                {/* darken the right side so the tax card sits on calm space */}
                <div aria-hidden="true" className="absolute inset-0 hidden rounded-2xl bg-gradient-to-l from-brand-navy/70 via-brand-navy/20 to-transparent lg:block" />
              </figure>
              <div className="relative mx-auto -mt-16 w-[92%] max-w-[380px] lg:absolute lg:right-8 lg:top-1/2 lg:mt-0 lg:w-[360px] lg:-translate-y-1/2">
                <TaxDemo />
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
