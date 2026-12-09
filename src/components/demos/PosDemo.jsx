import { AnimatePresence, motion } from 'framer-motion'
import { Bean, Check, Milk, Package, Printer, Search, Wheat, Boxes, BookCheck } from 'lucide-react'
import useLoop from './useLoop'

// A UAE grocery sale: prices in AED, 5% VAT, a tax invoice from the printer.
const products = [
  { name: 'Arabic bread', price: 3.5, Icon: Wheat, tint: 'bg-[#f4c430]/20 text-[#b8860b]' },
  { name: 'Fresh laban 1L', price: 4.25, Icon: Milk, tint: 'bg-[#a9d3f2]/30 text-[#1c62b0]' },
  { name: 'Basmati rice 5kg', price: 32, Icon: Package, tint: 'bg-[#cfe8b8]/50 text-[#2f7a34]' },
  { name: 'Dates 500g', price: 24.5, Icon: Bean, tint: 'bg-[#c98b5a]/20 text-[#8a5a33]' },
]

const aed = (n) => n.toFixed(2)
const STEPS = 12 // 0 empty · 1-4 items · 5 pay · 6-7 printing · 8 synced · 9-11 hold

export default function PosDemo() {
  const [ref, step] = useLoop(STEPS, 1000, 9)
  const count = Math.min(step, products.length)
  const basket = products.slice(0, count)
  const subtotal = basket.reduce((sum, p) => sum + p.price, 0)
  const vat = Math.round(subtotal * 5) / 100
  const total = subtotal + vat
  const paid = step >= 5
  const printing = step >= 6
  const synced = step >= 8

  return (
    <div ref={ref} aria-label="Animated example of a sale on FINOVA POS: four grocery items, 5% VAT, total AED 67.46, tax invoice printed, stock and accounts updated" role="img" className="relative mx-auto w-full max-w-[720px] select-none">
      <div className="flex items-end gap-3 sm:gap-5">
      <div className="min-w-0 flex-1">
      {/* terminal */}
      <div className="relative rounded-[22px] bg-[#0a1424] p-2.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] ring-1 ring-white/10">
        <div className="overflow-hidden rounded-[14px] bg-[#f7f5f0] text-brand-navy">
          {/* top bar */}
          <div className="flex items-center justify-between bg-brand-navy px-4 py-2.5 text-brand-paper">
            <span className="text-[12px] font-semibold tracking-wide">FINOVA POS · Branch 2</span>
            <span className="flex items-center gap-3 text-brand-paper/70">
              <Search size={14} strokeWidth={1.75} />
              <span className="hidden font-mono text-[11px] tabular-nums sm:inline">Cashier 04</span>
            </span>
          </div>

          <div className="grid sm:grid-cols-[1.15fr_1fr]">
            {/* products */}
            <div className="grid grid-cols-4 content-start gap-2 p-3 sm:grid-cols-2">
              {products.map((p, i) => {
                const hit = step === i + 1
                return (
                  <motion.div
                    key={p.name}
                    animate={hit ? { scale: [1, 0.94, 1] } : { scale: 1 }}
                    transition={{ duration: 0.35 }}
                    className={`rounded-lg border bg-white p-2 transition-colors sm:p-2.5 duration-300 ${hit ? 'border-brand-green ring-2 ring-brand-green/30' : 'border-brand-navy/10'}`}
                  >
                    <span className={`grid h-9 w-9 place-items-center rounded-md ${p.tint}`}>
                      <p.Icon size={18} strokeWidth={1.75} />
                    </span>
                    <p className="mt-2 hidden truncate text-[12px] font-semibold leading-tight sm:block">{p.name}</p>
                    <p className="mt-1.5 font-mono text-[10px] tabular-nums text-brand-navy/60 sm:mt-0 sm:text-[11px]">{aed(p.price)}</p>
                  </motion.div>
                )
              })}
            </div>

            {/* basket */}
            <div className="flex min-h-[230px] flex-col border-t border-brand-navy/10 bg-white p-3 sm:min-h-[262px] sm:border-l sm:border-t-0">
              <p className="text-[12px] font-semibold">Basket <span className="font-normal text-brand-navy/50">({count})</span></p>
              <ul className="mt-2 flex-1 space-y-1.5">
                <AnimatePresence initial={false}>
                  {basket.map((p) => (
                    <motion.li
                      key={p.name}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex justify-between gap-2 text-[11px] sm:text-[12px]"
                    >
                      <span className="truncate">{p.name}</span>
                      <span className="font-mono tabular-nums">{aed(p.price)}</span>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
              <dl className="space-y-1 border-t border-dashed border-brand-navy/25 pt-2 font-mono text-[11px] tabular-nums">
                <div className="flex justify-between text-brand-navy/60"><dt>Subtotal</dt><dd>{aed(subtotal)}</dd></div>
                <div className="flex justify-between text-brand-navy/60"><dt>VAT 5%</dt><dd>{aed(vat)}</dd></div>
                <div className="flex justify-between text-[13px] font-semibold text-brand-navy"><dt>Total AED</dt><dd>{aed(total)}</dd></div>
              </dl>
              <motion.div
                animate={step === 5 ? { scale: [1, 0.95, 1] } : { scale: 1 }}
                transition={{ duration: 0.3 }}
                className={`mt-2.5 flex h-9 items-center justify-center gap-1.5 rounded-md text-[12px] font-semibold text-white transition-colors duration-300 ${paid ? 'bg-brand-greenInk' : count ? 'bg-brand-blue' : 'bg-brand-navy/25'}`}
              >
                {paid ? (<><Check size={14} strokeWidth={2.5} /> Paid · Card</>) : 'Pay'}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      {/* stand */}
      <div className="mx-auto h-5 w-28 bg-gradient-to-b from-[#0a1424] to-[#13233a]" />
      <div className="mx-auto h-2 w-48 rounded-t-md bg-[#13233a]" />
      </div>

      {/* receipt printer + invoice, beside the till */}
      <div className="hidden w-[156px] shrink-0 sm:block">
        <div className="relative">
          <motion.div
            initial={false}
            animate={{ height: printing ? 'auto' : 0, opacity: printing ? 1 : 0 }}
            transition={{ duration: 1.4, ease: 'linear' }}
            className="absolute bottom-[calc(100%-8px)] left-1/2 w-[136px] -translate-x-1/2 overflow-hidden"
          >
            <div
              className="bg-[#fbfaf6] px-2.5 pb-3 pt-4 font-mono text-[8px] leading-[1.55] text-brand-navy shadow-lg sm:text-[9px]"
              style={{
                mask: 'conic-gradient(from 135deg at top, #0000, #000 1deg 89deg, #0000 90deg) 50% / 10px 100%',
                WebkitMask: 'conic-gradient(from 135deg at top, #0000, #000 1deg 89deg, #0000 90deg) 50% / 10px 100%',
              }}
            >
              <p className="text-center font-semibold tracking-wider">TAX INVOICE</p>
              <p className="mb-1.5 text-center text-brand-navy/60">Branch 2</p>
              {products.map((p) => (
                <p key={p.name} className="flex justify-between gap-2"><span className="truncate">{p.name}</span><span className="tabular-nums">{aed(p.price)}</span></p>
              ))}
              <p className="mt-1 flex justify-between border-t border-dashed border-brand-navy/40 pt-1"><span>VAT 5%</span><span className="tabular-nums">3.21</span></p>
              <p className="flex justify-between font-semibold"><span>TOTAL AED</span><span className="tabular-nums">67.46</span></p>
            </div>
          </motion.div>
          <div className="relative z-10 flex h-14 items-center justify-between rounded-xl bg-[#0a1424] px-3 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/10">
            <span className="h-1.5 w-[70%] rounded-full bg-black/70" />
            <span className="flex items-center gap-1.5 text-brand-paper/50">
              <Printer size={14} strokeWidth={1.75} />
              <span className={`h-1.5 w-1.5 rounded-full ${printing ? 'bg-brand-green' : 'bg-brand-paper/30'}`} />
            </span>
          </div>
        </div>
      </div>
      </div>

      {/* what happens after the sale */}
      <div className="mt-6 flex min-h-[36px] flex-wrap gap-2">
        {[
          { Icon: Printer, label: 'Tax invoice printed', mobileOnly: true },
          { Icon: Boxes, label: 'Stock updated · 4 items' },
          { Icon: BookCheck, label: 'Posted to accounts' },
        ].map(({ Icon, label, mobileOnly }, i) => (
          <motion.div
            key={label}
            initial={false}
            animate={{ opacity: synced ? 1 : 0, y: synced ? 0 : 10 }}
            transition={{ duration: 0.4, delay: synced ? i * 0.25 : 0 }}
            className={`${mobileOnly ? 'sm:hidden ' : ''}flex items-center gap-2 rounded-full bg-brand-paper px-3.5 py-2 text-[12px] font-semibold text-brand-navy shadow-[0_12px_30px_-12px_rgba(0,0,0,0.6)]`}
          >
            <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-green/20 text-brand-greenInk"><Icon size={12} strokeWidth={2} /></span>
            {label}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
