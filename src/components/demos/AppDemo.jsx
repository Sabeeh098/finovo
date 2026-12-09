import { AnimatePresence, motion } from 'framer-motion'
import { Bell, Check, ChevronRight, ClipboardList, UserCheck, Wrench } from 'lucide-react'
import useLoop from './useLoop'

// An example custom app: a paper job sheet turned into request → approval → done.
const fields = [
  ['Customer', 'Al Noor Trading'],
  ['Job', 'AC service · 3 units'],
  ['Location', 'Al Quoz, Dubai'],
]

const stages = [
  { label: 'Request', Icon: ClipboardList, until: 4 },
  { label: 'Approve', Icon: UserCheck, until: 7 },
  { label: 'Track', Icon: Wrench, until: 9 },
  { label: 'Done', Icon: Check, until: 13 },
]

const STEPS = 13 // 0-3 form · 4-6 approval · 7-8 in progress · 9-12 done

function Typed({ text, show }) {
  return (
    <span className="relative block h-[18px] overflow-hidden">
      <motion.span
        initial={false}
        animate={{ clipPath: show ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)' }}
        transition={{ duration: show ? 0.7 : 0, ease: 'linear' }}
        className="block whitespace-nowrap"
      >
        {text}
      </motion.span>
    </span>
  )
}

function Screen({ step }) {
  if (step < 4) {
    return (
      <motion.div key="form" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35 }} className="flex h-full flex-col">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-navy/50">New job</p>
        <p className="mt-1 text-[19px] font-semibold leading-tight">Service request</p>
        <div className="mt-4 space-y-3">
          {fields.map(([label, value], i) => (
            <div key={label} className={`rounded-lg border px-3 py-2 transition-colors duration-300 ${step === i ? 'border-brand-blue bg-white' : 'border-brand-navy/10 bg-white/70'}`}>
              <p className="text-[10px] text-brand-navy/50">{label}</p>
              <div className="text-[13px] font-medium"><Typed text={value} show={step >= i} /></div>
            </div>
          ))}
        </div>
        <motion.div
          animate={step === 3 ? { scale: [1, 0.95, 1] } : { scale: 1 }}
          className={`mt-auto flex h-10 items-center justify-center rounded-lg text-[13px] font-semibold text-white transition-colors duration-300 ${step === 3 ? 'bg-brand-greenInk' : 'bg-brand-blue'}`}
        >
          {step === 3 ? 'Sent for approval' : 'Submit request'}
        </motion.div>
      </motion.div>
    )
  }

  if (step < 7) {
    const approved = step >= 6
    return (
      <motion.div key="approve" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35 }} className="flex h-full flex-col">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-navy/50">Manager</p>
        <p className="mt-1 text-[19px] font-semibold leading-tight">Waiting for you</p>
        <div className="mt-4 rounded-xl bg-white p-3.5 shadow-[0_8px_20px_-12px_rgba(14,35,65,0.35)]">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-semibold">AC service · 3 units</p>
            <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold transition-colors duration-300 ${approved ? 'bg-brand-green/20 text-brand-greenInk' : 'bg-[#f4c430]/25 text-[#8a6a00]'}`}>
              {approved ? 'Approved' : 'Pending'}
            </span>
          </div>
          <p className="mt-1 text-[12px] text-brand-navy/60">Al Noor Trading · Al Quoz</p>
          <div className="mt-3 flex justify-between border-t border-brand-navy/10 pt-2 font-mono text-[12px] tabular-nums">
            <span className="text-brand-navy/60">Quote</span><span className="font-semibold">AED 450.00</span>
          </div>
        </div>
        <div className="mt-auto grid grid-cols-2 gap-2">
          <div className="flex h-10 items-center justify-center rounded-lg border border-brand-navy/15 text-[13px] font-semibold text-brand-navy/50">Ask a question</div>
          <motion.div
            animate={step === 5 ? { scale: [1, 0.93, 1] } : { scale: 1 }}
            className={`flex h-10 items-center justify-center gap-1.5 rounded-lg text-[13px] font-semibold text-white transition-colors duration-300 ${approved ? 'bg-brand-greenInk' : 'bg-brand-blue'}`}
          >
            {approved ? (<><Check size={14} strokeWidth={2.5} /> Approved</>) : 'Approve'}
          </motion.div>
        </div>
      </motion.div>
    )
  }

  const done = step >= 9
  const jobs = [
    { name: 'AC service · 3 units', who: 'Al Noor Trading', status: done ? 'Done' : 'In progress', live: true },
    { name: 'Shelf fit-out', who: 'Green Leaf Market', status: 'Scheduled' },
    { name: 'Cold room check', who: 'Bayside Grocery', status: 'Done' },
  ]
  return (
    <motion.div key="jobs" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35 }} className="relative flex h-full flex-col">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-navy/50">Today</p>
      <p className="mt-1 text-[19px] font-semibold leading-tight">Work orders</p>
      <ul className="mt-4 space-y-2">
        {jobs.map((job) => (
          <li key={job.name} className={`flex items-center gap-3 rounded-xl bg-white px-3 py-2.5 ${job.live ? 'ring-2 ring-brand-blue/30' : ''}`}>
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-colors duration-300 ${job.status === 'Done' ? 'bg-brand-green/20 text-brand-greenInk' : 'bg-brand-blue/10 text-brand-blue'}`}>
              {job.status === 'Done' ? <Check size={15} strokeWidth={2.5} /> : <Wrench size={15} strokeWidth={1.75} />}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[12.5px] font-semibold">{job.name}</span>
              <span className="block truncate text-[11px] text-brand-navy/55">{job.who} · {job.status}</span>
            </span>
            <ChevronRight size={14} className="text-brand-navy/30" />
          </li>
        ))}
      </ul>
      {progressBar(step)}
      <AnimatePresence>
        {done && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, delay: 0.3 }}
            className="absolute inset-x-0 -top-1 flex items-center gap-2.5 rounded-xl bg-brand-navy px-3 py-2.5 text-brand-paper shadow-lg"
          >
            <Bell size={15} className="text-brand-green" />
            <span className="text-[12px] leading-tight"><span className="font-semibold">Job closed.</span> Customer notified and invoice ready.</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function progressBar(step) {
  const pct = step >= 9 ? 100 : step === 8 ? 70 : 30
  return (
    <div className="mt-auto rounded-xl bg-white p-3">
      <div className="flex justify-between text-[11px]"><span className="font-semibold">AC service progress</span><span className="font-mono tabular-nums text-brand-navy/60">{pct}%</span></div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-brand-navy/10">
        <motion.div initial={false} animate={{ width: `${pct}%` }} transition={{ duration: 0.8 }} className="h-full rounded-full bg-brand-green" />
      </div>
    </div>
  )
}

export default function AppDemo() {
  const [ref, step] = useLoop(STEPS, 1100, 10)
  const current = stages.findIndex((s) => step < s.until)

  return (
    <div ref={ref} role="img" aria-label="Animated example of a custom business app: a service request is filled in, approved by a manager, tracked and closed" className="relative mx-auto flex w-full max-w-[620px] select-none items-center justify-center gap-6 sm:gap-10">
      {/* stage rail */}
      <ol className="hidden flex-col gap-3 sm:flex">
        {stages.map(({ label, Icon }, i) => {
          const state = i < current ? 'done' : i === current ? 'now' : 'next'
          return (
            <li key={label} className="flex items-center gap-3">
              <span className={`grid h-10 w-10 place-items-center rounded-full border-2 transition-colors duration-300 ${state === 'now' ? 'border-brand-green bg-brand-green text-brand-navy' : state === 'done' ? 'border-brand-green text-brand-green' : 'border-brand-paper/25 text-brand-paper/40'}`}>
                {state === 'done' ? <Check size={16} strokeWidth={2.5} /> : <Icon size={16} strokeWidth={1.75} />}
              </span>
              <span className={`text-[15px] font-semibold transition-colors duration-300 ${state === 'next' ? 'text-brand-paper/40' : 'text-brand-paper'}`}>{label}</span>
            </li>
          )
        })}
      </ol>

      {/* phone */}
      <div className="relative w-[272px] shrink-0 rounded-[44px] bg-[#0a1424] p-2.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.75)] ring-1 ring-white/15">
        <div className="relative h-[540px] overflow-hidden rounded-[36px] bg-[#f1eee7] text-brand-navy">
          <div className="flex items-center justify-between px-6 pb-2 pt-3.5 text-[11px] font-semibold">
            <span className="tabular-nums">9:41</span>
            <span className="h-5 w-20 rounded-full bg-[#0a1424]" />
            <span className="flex gap-0.5"><i className="h-2 w-1 rounded-sm bg-brand-navy" /><i className="h-2 w-1 rounded-sm bg-brand-navy" /><i className="h-2 w-1 rounded-sm bg-brand-navy/30" /></span>
          </div>
          <div className="relative h-[calc(100%-44px)] px-4 pb-5 pt-2">
            <AnimatePresence mode="wait" initial={false}>
              <Screen key={step < 4 ? 'form' : step < 7 ? 'approve' : 'jobs'} step={step} />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
