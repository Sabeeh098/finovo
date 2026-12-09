import Tick from './Tick'

const reasons = [
  ['Experienced and qualified professionals', 'Our team brings strong technical expertise and practical experience to deliver reliable financial solutions.'],
  ['UAE & India regulatory expertise', 'We ensure your business remains fully compliant with the latest regulatory requirements in both regions.'],
  ['Accurate and timely reporting', 'We provide precise financial reports on time to support effective decision-making.'],
  ['Industry knowledge', 'Our experience across multiple industries helps us offer relevant and actionable financial advice.'],
  ['Client-focused service', 'We prioritize your needs with prompt communication and consistent, dependable support.'],
]

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-brand-navy py-24 text-brand-paper lg:py-36">
      {/* oversized tick, cropped by the section edge */}
      <Tick className="pointer-events-none absolute -right-24 -top-20 h-[560px] w-[560px] text-brand-green opacity-[0.12] lg:-right-10" />

      <div className="container-custom relative grid gap-16 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="kicker text-brand-green">Why FINOVA</p>
          <h2 className="mt-6 text-[clamp(36px,3.6vw,52px)] font-semibold leading-[1.05] tracking-[-0.02em]">
            A firm built for clarity, deadlines, and better decisions.
          </h2>
          <p className="mt-6 max-w-[26rem] text-[17px] leading-[1.65] text-brand-paper/70">
            We pair compliance discipline with advisory judgment, so the numbers do more than close a file.
          </p>
        </div>

        <ol>
          {reasons.map(([title, description], index) => (
            <li key={title} className="group grid grid-cols-[56px_1fr] gap-x-6 border-t border-brand-paper/15 py-8 last:border-b sm:grid-cols-[88px_1fr]">
              <span className="type-poster row-span-2 text-[56px] leading-none text-brand-paper/20 transition-colors duration-300 group-hover:text-brand-green sm:text-[88px]">
                {index + 1}
              </span>
              <h3 className="flex items-start gap-3 text-[22px] font-semibold leading-tight sm:text-[26px]">
                <Tick className="mt-1 h-6 w-6 shrink-0 text-brand-green" />
                {title}
              </h3>
              <p className="mt-3 max-w-[36rem] text-[16px] leading-[1.65] text-brand-paper/70">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
