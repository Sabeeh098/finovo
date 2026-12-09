const industries = [
  'E-commerce and retail',
  'Real estate and construction',
  'Healthcare and pharma',
  'Manufacturing',
  'Aviation and logistics',
  'Education and training',
  'Professional services',
  'Family-owned groups',
]

export default function Industries() {
  return (
    <section id="industries" className="section-padding bg-brand-blue text-brand-paper">
      <div className="container-custom">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="max-w-[18ch] text-[clamp(32px,3.4vw,48px)] font-semibold leading-[1.08] tracking-[-0.02em]">
            Support shaped around how your sector works.
          </h2>
          <p className="max-w-[30rem] text-[16px] leading-[1.65] text-brand-paper/80">
            Different industries need different controls, reporting calendars, tax reviews, and management packs.
          </p>
        </div>

        <ul className="mt-16 grid border-t-2 border-brand-paper/40 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {industries.map((industry, index) => (
            <li
              key={industry}
              className="group flex min-h-[148px] flex-col justify-between gap-6 border-b border-brand-paper/25 py-6 sm:pr-6 sm:[&:nth-child(even)]:pl-6 sm:[&:nth-child(odd)]:border-r lg:border-r lg:px-6 lg:[&:nth-child(4n)]:border-r-0 lg:[&:nth-child(4n+1)]:pl-0"
            >
              <span className="font-mono text-[12px] tabular-nums text-brand-paper/60">{String(index + 1).padStart(2, '0')}</span>
              <span className="type-poster text-[clamp(28px,2.4vw,38px)] leading-[1] transition-colors duration-200 group-hover:text-brand-navy">
                {industry}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
