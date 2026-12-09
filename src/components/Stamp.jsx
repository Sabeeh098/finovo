// FINOVA's rubber stamp: double rule, wide caps, a slightly worn edge
export default function Stamp({ label = 'Filed', sub = 'FINOVA · On time', className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none border-[3px] border-current p-[3px] ${className}`}
      style={{ maskImage: 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27120%27 height=%2760%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence baseFrequency=%27.9%27 numOctaves=%272%27/%3E%3CfeColorMatrix values=%270 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 -1.6 1.25%27/%3E%3C/filter%3E%3Crect width=%27120%27 height=%2760%27 filter=%27url(%23n)%27/%3E%3C/svg%3E")', WebkitMaskImage: 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27120%27 height=%2760%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence baseFrequency=%27.9%27 numOctaves=%272%27/%3E%3CfeColorMatrix values=%270 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 -1.6 1.25%27/%3E%3C/filter%3E%3Crect width=%27120%27 height=%2760%27 filter=%27url(%23n)%27/%3E%3C/svg%3E")' }}
    >
      <div className="border border-current px-4 pb-1 pt-2 text-center">
        <p className="type-poster text-[52px] leading-[0.9] tracking-[0.04em]">{label}</p>
        <p className="type-wide mt-1 text-[9px] tracking-[0.2em]">{sub}</p>
      </div>
    </div>
  )
}
