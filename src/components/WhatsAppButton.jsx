import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X } from 'lucide-react'

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false)
  const [tooltip, setTooltip] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1500)
    const t2 = setTimeout(() => setTooltip(true), 3000)
    const t3 = setTimeout(() => setTooltip(false), 7000)
    return () => { clearTimeout(t); clearTimeout(t2); clearTimeout(t3) }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
          {/* Tooltip */}
          <AnimatePresence>
            {tooltip && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 10 }}
                transition={{ duration: 0.2 }}
                className="relative bg-navy-800/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-premium max-w-[220px]"
              >
                <button
                  onClick={() => setTooltip(false)}
                  className="absolute top-2 right-2 text-white/30 hover:text-white/60"
                >
                  <X size={12} />
                </button>
                <p className="text-white font-semibold font-sans text-sm mb-0.5">Chat with us!</p>
                <p className="text-white/50 font-sans text-xs">Get a free consultation with Mr. Shaiju right now.</p>
                {/* Tail */}
                <div className="absolute -bottom-2 right-6 w-4 h-4 bg-navy-800 border-r border-b border-white/10 rotate-45" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Button */}
          <motion.a
            href="https://wa.me/971500000000?text=Hello%20FINOVA%2C%20I%20would%20like%20to%20get%20a%20free%20consultation."
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-14 h-14 bg-gradient-to-br from-[#25D366] to-[#128C7E] rounded-2xl shadow-lg flex items-center justify-center hover:shadow-[0_0_30px_rgba(37,211,102,0.3)] transition-shadow relative"
          >
            <MessageCircle size={26} className="text-white" fill="white" />
            {/* Pulse ring */}
            <span className="absolute inset-0 rounded-2xl animate-ping bg-[#25D366] opacity-20" />
          </motion.a>
        </div>
      )}
    </AnimatePresence>
  )
}
