import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.a href="https://wa.me/971500000000?text=Hello%20FINOVA%2C%20I%20would%20like%20to%20book%20a%20consultation." target="_blank" rel="noopener noreferrer" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.25 }} className="focus-ring fixed bottom-5 right-5 z-50 rounded-full bg-[#1f8f5f] px-5 py-3 text-sm font-extrabold text-white shadow-lift transition hover:-translate-y-0.5" aria-label="Chat with FINOVA on WhatsApp">
          WhatsApp
        </motion.a>
      )}
    </AnimatePresence>
  )
}
