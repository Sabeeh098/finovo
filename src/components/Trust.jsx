const stats = [
  { value: '15', unit: '+', label: 'Years of professional experience' },
  { value: '500', unit: '+', label: 'Client engagements supported' },
  { value: '3', unit: '', label: 'Regional offices and partner desks' },
  { value: '2', unit: '', label: 'Countries: cross-border advisory across the UAE and India' },
]

export default function Trust() {
  return (
    <section aria-label="FINOVA in numbers" className="bg-brand-green text-brand-navy">
      <div className="container-custom pb-16 pt-20 lg:pb-20 lg:pt-56">
        <dl className="grid grid-cols-2 gap-y-12 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={stat.label} className={`pr-6 ${index > 0 ? 'lg:border-l-2 lg:border-brand-navy lg:pl-8' : ''} ${index % 2 ? 'border-l-2 border-brand-navy pl-6 lg:pl-8' : ''}`}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="type-poster text-[clamp(72px,8.6vw,136px)] leading-[0.8]">
                {stat.value}
                <span className="text-brand-paper">{stat.unit}</span>
              </dd>
              <dd className="mt-5 max-w-[16rem] text-[15px] font-medium leading-snug">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
