import React, { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

export default function PoemModal({ poem, onClose }) {
  useEffect(() => {
    if (!poem) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [poem, onClose])

  return (
    <AnimatePresence>
      {poem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] bg-plum-900/35 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 18 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md max-h-[85vh] overflow-y-auto glass-card-pink rounded-[2rem] p-7 sm:p-8 shadow-glow border border-white/90"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close poem"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/80 hover:bg-white flex items-center justify-center text-plum-700 hover:text-pink-500 shadow-sm transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center mb-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 text-xs font-bold text-purple-600 mb-3 shadow-sm">
                <span>{poem.emoji}</span>
                <span>{poem.tag}</span>
              </span>
              <h2 className="font-script text-4xl font-bold text-dreamy-gradient leading-tight">
                {poem.title}
              </h2>
            </div>

            <div className="space-y-1.5 text-center">
              {poem.lines.map((line, i) =>
                line === '' ? (
                  <div key={i} className="h-3" />
                ) : (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.045 }}
                    className="text-[15px] sm:text-base leading-relaxed font-medium text-plum-800"
                  >
                    {line}
                  </motion.p>
                ),
              )}
            </div>

            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 text-white text-xs font-bold shadow-soft hover:opacity-95 transition-opacity"
              >
                Close with a hug 💗
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
