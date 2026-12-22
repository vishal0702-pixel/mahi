import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

const STICKERS = [
  { emoji: '💖', left: '6%', top: '12%', size: 'text-xl' },
  { emoji: '🌸', left: '88%', top: '16%', size: 'text-2xl' },
  { emoji: '💜', left: '14%', top: '44%', size: 'text-lg' },
  { emoji: '✨', left: '92%', top: '48%', size: 'text-xl' },
  { emoji: '💗', left: '5%', top: '76%', size: 'text-2xl' },
  { emoji: '🎀', left: '85%', top: '80%', size: 'text-xl' },
  { emoji: '🌸', left: '26%', top: '88%', size: 'text-lg' },
  { emoji: '✨', left: '72%', top: '8%', size: 'text-lg' },
]

export default function BackgroundDecor() {
  const containerRef = useRef(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !containerRef.current) return

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.floating-sticker')
      items.forEach((el, i) => {
        gsap.to(el, {
          y: i % 2 === 0 ? -18 : 16,
          x: i % 3 === 0 ? 10 : -8,
          rotation: i % 2 === 0 ? 10 : -10,
          duration: 4.5 + (i % 4) * 1.1,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.3,
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
    >
      {/* Dreamy soft color blobs */}
      <div className="absolute -top-24 -left-20 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-pink-200/45 blur-3xl" />
      <div className="absolute top-1/4 -right-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-purple-200/45 blur-3xl" />
      <div className="absolute -bottom-24 left-1/4 w-80 h-80 sm:w-[28rem] sm:h-[28rem] rounded-full bg-fuchsia-100/50 blur-3xl" />

      {/* Subtle floating heart/flower stickers (behind content, never blocking text) */}
      {STICKERS.map((item, idx) => (
        <span
          key={idx}
          className={`floating-sticker absolute opacity-35 sm:opacity-45 select-none ${item.size}`}
          style={{ left: item.left, top: item.top }}
        >
          {item.emoji}
        </span>
      ))}
    </div>
  )
}
