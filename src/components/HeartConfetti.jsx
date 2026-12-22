import React, { useMemo } from 'react'
import { motion } from 'framer-motion'

const EMOJIS = ['💖', '💜', '🌸', '💗', '✨', '🎀', '🤍', '💕']

export default function HeartConfetti({ active }) {
  const pieces = useMemo(() => {
    return Array.from({ length: 34 }).map((_, i) => ({
      id: i,
      emoji: EMOJIS[i % EMOJIS.length],
      left: `${5 + Math.random() * 90}%`,
      delay: Math.random() * 0.55,
      duration: 2.2 + Math.random() * 1.4,
      xDrift: (Math.random() - 0.5) * 140,
      rotate: (Math.random() - 0.5) * 180,
      size: 18 + Math.random() * 16,
    }))
  }, [active])

  if (!active) return null

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[80] overflow-hidden"
    >
      {pieces.map((piece) => (
        <motion.span
          key={piece.id}
          initial={{ y: '105vh', x: 0, opacity: 1, scale: 0.6, rotate: 0 }}
          animate={{
            y: '-15vh',
            x: piece.xDrift,
            opacity: [1, 1, 0],
            scale: [0.7, 1.2, 0.9],
            rotate: piece.rotate,
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: 'easeOut',
          }}
          className="fixed select-none"
          style={{
            left: piece.left,
            fontSize: `${piece.size}px`,
          }}
        >
          {piece.emoji}
        </motion.span>
      ))}
    </div>
  )
}
