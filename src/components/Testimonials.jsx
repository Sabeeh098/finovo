const testimonials = [
  {
    name: 'Mariam Al Qasimi',
    role: 'Managing Director, Al Noor Trading',
    quote: 'FINOVA cleaned up our monthly reporting and gave us a tax calendar the team actually follows.',
  },
  {
    name: 'Arjun Menon',
    role: 'Founder, Meridian Buildworks',
    quote: 'Their audit team was direct, thorough, and practical. We finished with better controls, not just signed statements.',
  },
  {
    name: 'Nadia Fernandes',
    role: 'CFO, Blue Harbour Clinics',
    quote: 'The advice is technical when it needs to be, but the recommendations are always clear enough for the board.',
  },
]

const [lead, ...rest] = testimonials

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-brand-green py-24 text-brand-navy lg:py-36">
      <span aria-hidden="true" className="type-poster pointer-events-none absolute -left-4 -top-10 select-none text-[420px] leading-none text-brand-navy/10 lg:text-[640px]">
        &ldquo;
      </span>

      <div className="container-custom relative">
        <p className="kicker">Trusted for work that needs care and precision</p>

        <figure className="mt-10 lg:mt-14">
          <blockquote className="max-w-[22ch] text-[clamp(36px,4.6vw,72px)] font-semibold leading-[1.05] tracking-[-0.025em]">
            {lead.quote}
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-4">
            <span className="h-[3px] w-12 bg-brand-navy" />
            <span>
              <span className="type-wide block text-[13px]">{lead.name}</span>
              <span className="text-[15px] text-brand-navy/75">{lead.role}</span>
            </span>
          </figcaption>
        </figure>

        <div className="mt-20 grid gap-px bg-brand-navy md:grid-cols-2">
          {rest.map((item) => (
            <figure key={item.name} className="bg-brand-green p-0 py-8 md:px-10 md:first:pl-0">
              <blockquote className="text-[20px] font-medium leading-[1.45]">&ldquo;{item.quote}&rdquo;</blockquote>
              <figcaption className="mt-6">
                <span className="type-wide block text-[12px]">{item.name}</span>
                <span className="text-[14px] text-brand-navy/75">{item.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
