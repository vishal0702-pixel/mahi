import React, { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { Heart } from 'lucide-react'
import { welcomeContent } from '../data/content'
import { useMedia } from '../context/MediaContext'

export default function Welcome() {
  const navigate = useNavigate()
  const { startMedia } = useMedia()
  const envelopeRef = useRef(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !envelopeRef.current) return

    const ctx = gsap.context(() => {
      gsap.to(envelopeRef.current, {
        y: -14,
        rotation: 1.8,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    })
    return () => ctx.revert()
  }, [])

  const handleOpenHeart = async () => {
    await startMedia()
    navigate('/sorry')
  }

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.45 }}
      className="relative z-10 min-h-[100dvh] flex flex-col items-center justify-center px-5 pt-safe pb-safe text-center"
    >
      {/* Floating Dreamy Envelope */}
      <motion.div
        ref={envelopeRef}
        initial={{ scale: 0.85, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        onClick={handleOpenHeart}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') handleOpenHeart()
        }}
        aria-label="Open my heart envelope"
        className="relative w-56 h-36 sm:w-72 sm:h-48 cursor-pointer select-none mb-7 sm:mb-9 group"
      >
        {/* Envelope back */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-pink-100 via-white to-purple-100 shadow-glow border-2 border-white/95" />

        {/* Inner letter peeking out slightly */}
        <div className="absolute left-5 right-5 top-3 h-24 rounded-2xl bg-white/90 border border-pink-100 shadow-sm flex items-start justify-center pt-3 transition-transform duration-500 group-hover:-translate-y-4">
          <span className="font-script text-xl text-pink-400">For you, jaan 💗</span>
        </div>

        {/* Envelope bottom flap */}
        <div
          className="absolute inset-x-0 bottom-0 h-28 rounded-b-3xl bg-gradient-to-tr from-pink-200/80 via-blush-100/90 to-lavender-100/85 border-t border-white/70"
          style={{
            clipPath: 'polygon(0 28%, 50% 0, 100% 28%, 100% 100%, 0 100%)',
          }}
        />

        {/* Heart wax seal */}
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-gradient-to-br from-pink-400 via-rose-400 to-purple-400 flex items-center justify-center shadow-dreamy border-2 border-white"
        >
          <Heart className="w-7 h-7 text-white fill-white" />
        </motion.div>

        {/* Cute corner stickers */}
        <span className="absolute -top-3 -right-3 text-2xl rotate-12">🌸</span>
        <span className="absolute -bottom-2 -left-3 text-2xl -rotate-12">✨</span>
      </motion.div>

      {/* Main Heading */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="max-w-md"
      >
        <p className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full glass-pill text-xs sm:text-sm font-bold text-purple-600 mb-4">
          <span>🎀</span>
          <span>{welcomeContent.fromLine}</span>
        </p>

        <h1 className="font-script text-6xl sm:text-8xl font-bold text-dreamy-gradient leading-none mb-3 sm:mb-4 drop-shadow-sm">
          {welcomeContent.name}
        </h1>

        {welcomeContent.nicknames?.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-4 px-1">
            {welcomeContent.nicknames.map((nick, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-full bg-white/75 border border-pink-200/80 text-[11px] sm:text-xs font-bold text-plum-700 shadow-sm"
              >
                {nick}
              </span>
            ))}
          </div>
        )}

        <p className="text-sm sm:text-base font-medium text-plum-700/90 leading-relaxed mb-7 sm:mb-8 px-1">
          {welcomeContent.subtitle}
        </p>

        <motion.button
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleOpenHeart}
          className="relative w-full max-w-[260px] sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 text-white font-bold text-base sm:text-lg shadow-glow hover:shadow-dreamy transition-shadow border border-white/60"
        >
          <span>{welcomeContent.buttonText}</span>
        </motion.button>

        <p className="mt-4 text-xs font-semibold text-plum-700/65">
          {welcomeContent.hint}
        </p>

        <p className="mt-8 text-xs font-medium text-purple-500/75">
          {welcomeContent.footerNote}
        </p>
      </motion.div>
    </motion.main>
  )
}
