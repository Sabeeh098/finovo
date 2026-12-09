import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, FileCheck2 } from 'lucide-react'
import useLoop from './useLoop'

// Illustrative figures for a sample company, worked with UAE rules:
// VAT at 5%; corporate tax 0% up to AED 375,000 of taxable income, 9% above.
const vatRows = [
  { label: 'Standard-rated sales', base: 840000, tax: 42000, note: 'Output VAT' },
  { label: 'Purchases & expenses', base: 520000, tax: -26000, note: 'Input VAT recoverable' },
]
const ctRows = [
  { label: 'First AED 375,000', base: 375000, rate: '0%', tax: 0 },
  { label: 'Above AED 375,000', base: 825000, rate: '9%', tax: 74250 },
]

const STEPS = 14 // 0-4 VAT · 5-6 VAT filed · 7-11 corporate tax · 12-13 filed
const fmt = (n) => Math.abs(n).toLocaleString('en-US')

function Count({ to }) {
  const [value, setValue] = useState(to)
  const from = useRef(to)
  useEffect(() => {
    const start = performance.now()
    const begin = from.current
    let frame
    const tick = (now) => {
      const t = Math.min((now - start) / 700, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(Math.round(begin + (to - begin) * eased))
      if (t < 1) frame = requestAnimationFrame(tick)
      else from.current = to
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [to])
  return <>{fmt(value)}</>
}

function Filed({ show, text }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 1.5, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: -8 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.5, 0, 0.75, 0] }}
          className="pointer-events-none absolute left-0 top-0.5 rounded-md border-[3px] border-brand-greenInk px-3 py-1 text-brand-greenInk mix-blend-multiply"
        >
          <p className="type-poster text-[26px] leading-none">Filed</p>
          <p className="text-[8px] font-semibold uppercase tracking-[0.18em]">{text}</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function TaxDemo() {
  const [ref, step] = useLoop(STEPS, 1100, 6)
  const vat = step < 7
  const shown = vat ? Math.min(step, 2) : Math.min(step - 7, 2)
  const filed = vat ? step >= 5 : step >= 12
  const submitting = vat ? step === 4 : step === 11

  const vatNet = shown >= 2 ? 16000 : shown === 1 ? 42000 : 0
  const ctTotal = shown >= 2 ? 74250 : 0

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Animated example of FINOVA preparing a sample company's VAT return and corporate tax return, then filing both"
      className="relative w-full select-none overflow-hidden rounded-2xl bg-brand-paper text-brand-navy shadow-[0_30px_60px_-24px_rgba(4,12,26,0.65)]"
    >
      {/* header */}
      <div className="flex items-center justify-between border-b-2 border-brand-navy px-5 pb-3 pt-4">
        <div>
          <p className="kicker text-[10px] text-brand-greenInk">Sample company · Dubai</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={vat ? 'vat' : 'ct'}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="type-poster mt-1 text-[22px] sm:text-[26px]"
            >
              {vat ? 'VAT return · Q4' : 'Corporate tax · 2026'}
            </motion.p>
          </AnimatePresence>
        </div>
        <span className="flex gap-1">
          {['VAT', 'CT'].map((tab, i) => (
            <span key={tab} className={`rounded-full px-2.5 py-1 text-[10px] font-semibold transition-colors duration-300 ${(i === 0) === vat ? 'bg-brand-navy text-brand-paper' : 'bg-brand-navy/10 text-brand-navy/50'}`}>
              {tab}
            </span>
          ))}
        </span>
      </div>

      {/* rows */}
      <div className="relative min-h-[214px] px-5 pt-3">
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul key={vat ? 'vat' : 'ct'} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            {(vat ? vatRows : ctRows).map((row, i) => (
              <motion.li
                key={row.label}
                initial={false}
                animate={{ opacity: i < shown ? 1 : 0.25 }}
                transition={{ duration: 0.4 }}
                className="flex items-end justify-between gap-3 border-b border-brand-navy/15 py-2.5"
              >
                <span>
                  <span className="block text-[13px] font-semibold">{row.label}</span>
                  <span className="block font-mono text-[11px] tabular-nums text-brand-navy/55">
                    AED {fmt(row.base)} {vat ? `· ${row.note}` : `× ${row.rate}`}
                  </span>
                </span>
                <span className="font-mono text-[13px] font-semibold tabular-nums">
                  {row.tax < 0 ? '−' : ''}{fmt(row.tax)}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>

        <div className="mt-3 flex items-end justify-between">
          <span className="relative h-12 flex-1">
            <span className={`absolute left-0 top-1/2 -translate-y-1/2 text-[12px] font-semibold text-brand-navy/70 transition-opacity duration-200 ${filed ? 'opacity-0' : ''}`}>{vat ? 'Net VAT payable' : 'Corporate tax payable'}</span>
            <Filed show={filed} text={vat ? 'FTA · VAT201' : 'FTA · CT return'} />
          </span>
          <span className="type-poster text-[34px] leading-none tabular-nums">
            <span className="mr-1 text-[16px] text-brand-navy/50">AED</span>
            <Count to={vat ? vatNet : ctTotal} />
          </span>
        </div>

      </div>

      {/* footer action */}
      <div className="flex items-center justify-between gap-3 bg-brand-bone px-5 py-3">
        <span className="text-[11px] text-brand-navy/60">{vat ? 'Due by the 28th after the quarter' : 'Due within 9 months of year end'}</span>
        <motion.span
          animate={submitting ? { scale: [1, 0.94, 1] } : { scale: 1 }}
          className={`inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-3 text-[11px] font-semibold transition-colors duration-300 ${filed ? 'bg-brand-greenInk text-white' : 'bg-brand-navy text-brand-paper'}`}
        >
          {filed ? (<><Check size={13} strokeWidth={2.5} /> Submitted</>) : (<><FileCheck2 size={13} strokeWidth={2} /> Submit to FTA</>)}
        </motion.span>
      </div>
    </div>
  )
}
