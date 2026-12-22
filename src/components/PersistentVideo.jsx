import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { mediaConfig } from '../data/content'
import { useMedia } from '../context/MediaContext'

/**
 * Single persistent <video> element mounted OUTSIDE <Routes>.
 * - Never unmounted when navigating between pages.
 * - Never uses display: none (hidden visually off-screen at 1px x 1px, opacity 0)
 *   so audio continues playing smoothly across every page forward & back.
 * - Moves visually over the Our Memories frame using position: fixed +
 *   getBoundingClientRect() synced on scroll, resize, and ResizeObserver.
 */
export default function PersistentVideo() {
  const { videoRef, slotElement, videoError } = useMedia()
  const location = useLocation()
  const isMemoriesPage = location.pathname === '/memories'

  const [rect, setRect] = useState(null)

  useEffect(() => {
    if (!isMemoriesPage || !slotElement) {
      setRect(null)
      return
    }

    let rafId = null
    let settleTimer = null

    const updateRect = () => {
      if (!slotElement) return
      const r = slotElement.getBoundingClientRect()
      if (r.width > 10 && r.height > 10) {
        setRect({
          top: r.top,
          left: r.left,
          width: r.width,
          height: r.height,
        })
      }
    }

    const scheduleUpdate = () => {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(updateRect)
    }

    // Immediate sync + short settle loop for page transition animation
    updateRect()
    let ticks = 0
    const settleLoop = () => {
      updateRect()
      ticks += 1
      if (ticks < 45) {
        settleTimer = requestAnimationFrame(settleLoop)
      }
    }
    settleTimer = requestAnimationFrame(settleLoop)

    const resizeObserver = new ResizeObserver(scheduleUpdate)
    resizeObserver.observe(slotElement)

    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      if (settleTimer) cancelAnimationFrame(settleTimer)
      resizeObserver.disconnect()
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [isMemoriesPage, slotElement])

  const shouldShow = isMemoriesPage && Boolean(rect) && !videoError

  const containerStyle = shouldShow
    ? {
        position: 'fixed',
        top: `${rect.top}px`,
        left: `${rect.left}px`,
        width: `${rect.width}px`,
        height: `${rect.height}px`,
        opacity: 1,
        pointerEvents: 'auto',
        zIndex: 25,
        borderRadius: '1.15rem',
        overflow: 'hidden',
        background: 'linear-gradient(145deg, #2f1938 0%, #45284f 50%, #3a1f47 100%)',
        transition: 'opacity 280ms ease',
      }
    : {
        // Visually hidden without unmounting and without display: none
        position: 'fixed',
        top: '-4px',
        left: '-4px',
        width: '1px',
        height: '1px',
        opacity: 0,
        pointerEvents: 'none',
        zIndex: -1,
        overflow: 'hidden',
      }

  return (
    <div style={containerStyle} aria-hidden={!shouldShow}>
      <video
        ref={videoRef}
        src={mediaConfig.videoSrc}
        loop
        playsInline
        webkit-playsinline="true"
        preload="auto"
        controls={shouldShow}
        className="w-full h-full object-contain"
        style={{ backgroundColor: 'transparent' }}
      />
    </div>
  )
}
