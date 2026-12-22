import React, { useEffect, useRef, useState } from 'react'

const TRAIL_EMOJIS = ['💖', '💜', '🌸', '💗', '✨', '🎀']

export default function CursorTrail() {
  const [particles, setParticles] = useState([])
  const idRef = useRef(0)
  const lastMoveRef = useRef(0)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const spawn = (x, y, count = 1, isSparkle = false) => {
      const now = Date.now()
      const newItems = Array.from({ length: count }).map((_, idx) => {
        idRef.current += 1
        const angle = (Math.PI * 2 * idx) / count + Math.random() * 0.6
        const dist = isSparkle ? 18 + Math.random() * 28 : 4 + Math.random() * 10
        return {
          id: idRef.current,
          x,
          y,
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist - (isSparkle ? 20 : 28),
          emoji: isSparkle
            ? ['✨', '💖', '💗', '🌸'][Math.floor(Math.random() * 4)]
            : TRAIL_EMOJIS[Math.floor(Math.random() * TRAIL_EMOJIS.length)],
          size: isSparkle ? 16 + Math.random() * 8 : 13 + Math.random() * 6,
          createdAt: now,
        }
      })

      setParticles((prev) => [...prev.slice(-24), ...newItems])

      setTimeout(() => {
        const ids = new Set(newItems.map((i) => i.id))
        setParticles((prev) => prev.filter((p) => !ids.has(p.id)))
      }, 850)
    }

    const isFinePointer = window.matchMedia('(pointer: fine)').matches

    const handleMouseMove = (e) => {
      // Only spawn cursor trail on laptops/desktops (phones still get tap sparkles)
      if (!isFinePointer) return
      const now = performance.now()
      if (now - lastMoveRef.current < 95) return
      lastMoveRef.current = now
      spawn(e.clientX, e.clientY, 1, false)
    }

    const handlePointerDown = (e) => {
      spawn(e.clientX, e.clientY, isFinePointer ? 5 : 4, true)
    }

    if (isFinePointer) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true })
    }
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })

    return () => {
      if (isFinePointer) {
        window.removeEventListener('mousemove', handleMouseMove)
      }
      window.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [])

  if (particles.length === 0) return null

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[60] overflow-hidden"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="fixed select-none will-change-transform"
          style={{
            left: p.x,
            top: p.y,
            fontSize: `${p.size}px`,
            transform: 'translate(-50%, -50%)',
            animation: 'trailFade 800ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
            '--dx': `${p.dx}px`,
            '--dy': `${p.dy}px`,
          }}
        >
          {p.emoji}
        </span>
      ))}
      <style>{`
        @keyframes trailFade {
          0% {
            opacity: 0.95;
            transform: translate(-50%, -50%) scale(0.7);
          }
          50% {
            opacity: 0.9;
            transform: translate(calc(-50% + var(--dx) * 0.6), calc(-50% + var(--dy) * 0.6)) scale(1.1);
          }
          100% {
            opacity: 0;
            transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(0.45);
          }
        }
      `}</style>
    </div>
  )
}
