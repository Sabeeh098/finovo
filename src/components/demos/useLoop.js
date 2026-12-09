import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

// Steps through 0..steps-1 on a timer while the demo is on screen, then
// starts again. With reduced motion it holds the finished state.
export default function useLoop(steps, interval, finalStep = steps - 1) {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '0px 0px -15% 0px' })
  const reduce = useReducedMotion()
  const [step, setStep] = useState(finalStep)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (reduce || !inView) return
    if (!started) {
      setStarted(true)
      setStep(0)
    }
    const id = setInterval(() => setStep((s) => (s + 1) % steps), interval)
    return () => clearInterval(id)
  }, [inView, reduce, steps, interval, started])

  return [ref, step]
}
