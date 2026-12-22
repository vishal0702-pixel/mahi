import React, { useState } from 'react'
import { motion } from 'framer-motion'

export default function FlipCard({ card }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-label={`${card.frontTitle} — tap to flip`}
      className="perspective-1000 w-full h-44 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 rounded-3xl"
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.55, type: 'spring', stiffness: 260, damping: 24 }}
        className="relative w-full h-full transform-style-3d"
      >
        {/* Front */}
        <div className="backface-hidden absolute inset-0 glass-card rounded-3xl p-5 flex flex-col items-center justify-center text-center gap-2 hover:shadow-glow transition-shadow">
          <span className="text-3xl mb-1">{card.frontEmoji}</span>
          <h3 className="font-script text-2xl font-bold text-plum-800">{card.frontTitle}</h3>
          <span className="text-[11px] font-semibold tracking-wide uppercase text-pink-500/80 mt-1">
            Tap to open 💌
          </span>
        </div>

        {/* Back */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 glass-card-pink rounded-3xl p-5 flex flex-col items-center justify-center text-center">
          <p className="text-sm leading-relaxed font-semibold text-plum-800">
            {card.backText}
          </p>
          <span className="text-[11px] font-semibold text-purple-500/80 mt-2">
            Tap to flip back
          </span>
        </div>
      </motion.div>
    </button>
  )
}
