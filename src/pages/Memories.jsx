import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CheckCircle2, Image as ImageIcon } from 'lucide-react'
import { mediaConfig, memoriesContent } from '../data/content'
import PageTransition from '../components/PageTransition'
import HeartConfetti from '../components/HeartConfetti'

gsap.registerPlugin(ScrollTrigger)

export default function Memories() {
  const timelineRef = useRef(null)
  const lineRef = useRef(null)

  const [photoError, setPhotoError] = useState(false)
  const [showTalkCard, setShowTalkCard] = useState(false)
  const [confettiKey, setConfettiKey] = useState(0)

  // GSAP ScrollTrigger timeline line draw + card reveals
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !timelineRef.current) return

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 78%',
              end: 'bottom 78%',
              scrub: 0.6,
            },
          },
        )
      }

      gsap.utils.toArray('.timeline-item').forEach((item) => {
        gsap.from(item, {
          y: 26,
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 86%',
            once: true,
          },
        })
      })
    }, timelineRef)

    return () => ctx.revert()
  }, [])

  const handleTalkClick = () => {
    setShowTalkCard(true)
    setConfettiKey((k) => k + 1)
  }

  return (
    <PageTransition>
      <HeartConfetti key={confettiKey} active={confettiKey > 0} />

      <div className="max-w-3xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-pill text-xs font-bold text-pink-500 mb-3">
            <span>💖</span>
            <span>Real moments</span>
          </span>
          <h1 className="font-script text-5xl sm:text-6xl font-bold text-dreamy-gradient leading-tight mb-3">
            {memoriesContent.heading}
          </h1>
          <p className="text-sm sm:text-base text-plum-700/85 font-medium max-w-lg mx-auto">
            {memoriesContent.subheading}
          </p>
        </div>

        {/* Animated Vertical Timeline */}
        <section ref={timelineRef} className="relative mb-12 sm:mb-14 pl-10 sm:pl-0">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute left-3.5 sm:left-1/2 sm:-translate-x-1/2 top-2 bottom-2 w-1 rounded-full bg-pink-200/60"
          />
          {/* Animated glowing line */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute left-3.5 sm:left-1/2 sm:-translate-x-1/2 top-2 bottom-2 w-1 rounded-full bg-gradient-to-b from-pink-400 via-fuchsia-400 to-purple-400 shadow-glow"
          />

          <div className="space-y-5 sm:space-y-8">
            {memoriesContent.timeline.map((item, idx) => {
              const isLeft = idx % 2 === 0
              return (
                <div
                  key={item.id}
                  className={`timeline-item relative sm:flex ${
                    isLeft ? 'sm:justify-start' : 'sm:justify-end'
                  }`}
                >
                  {/* Node dot */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-[2.375rem] sm:left-1/2 sm:-translate-x-1/2 top-5 w-7 h-7 rounded-full bg-gradient-to-br from-pink-400 to-purple-400 border-2 border-white shadow-soft flex items-center justify-center text-xs"
                  >
                    <span>{item.emoji}</span>
                  </div>

                  {/* Card */}
                  <div className="sm:w-[46%] glass-card rounded-3xl p-5 sm:p-6 hover:shadow-glow transition-shadow">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-pink-100/90 text-[11px] font-bold text-pink-600">
                        {item.date}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-purple-100/90 text-[11px] font-bold text-purple-600">
                        {item.location}
                      </span>
                    </div>
                    <h3 className="font-script text-2xl sm:text-3xl font-bold text-plum-800 mb-1.5 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed font-medium text-plum-700">
                      {item.text}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Pretty Framed Photo Section */}
        <section className="mb-14">
          <div className="text-center mb-5">
            <h2 className="font-script text-4xl sm:text-5xl font-bold text-plum-800">
              {memoriesContent.photoSectionTitle}
            </h2>
          </div>

          <div className="relative p-3 sm:p-4 rounded-[2rem] bg-gradient-to-br from-pink-300 via-fuchsia-200 to-purple-300 shadow-glow">
            {/* Corner decorative stickers */}
            <span aria-hidden="true" className="absolute -top-3 -left-2 text-2xl select-none">🎀</span>
            <span aria-hidden="true" className="absolute -top-3 -right-2 text-2xl select-none">✨</span>
            <span aria-hidden="true" className="absolute -bottom-3 -left-2 text-2xl select-none">🌸</span>
            <span aria-hidden="true" className="absolute -bottom-3 -right-2 text-2xl select-none">💖</span>

            <div className="relative w-full rounded-[1.25rem] overflow-hidden bg-gradient-to-br from-pink-100 via-white to-purple-100 flex items-center justify-center min-h-[260px] sm:min-h-[340px]">
              {!photoError ? (
                <img
                  src={mediaConfig.photoSrc}
                  alt="Mahi and Vishu"
                  onError={() => setPhotoError(true)}
                  className="w-full max-h-[70vh] object-contain rounded-[1.25rem]"
                />
              ) : (
                <div className="text-center px-6 py-10 max-w-sm">
                  <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center">
                    <ImageIcon className="w-7 h-7 text-plum-700" />
                  </div>
                  <h3 className="font-script text-3xl text-plum-800 mb-2">
                    {mediaConfig.missingPhotoTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-plum-700/85 leading-relaxed">
                    {mediaConfig.missingPhotoText}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-3 px-2 text-center">
              <p className="text-xs sm:text-sm font-semibold text-plum-800">
                {mediaConfig.photoCaption}
              </p>
            </div>
          </div>
        </section>

        {/* Promise Card */}
        <section className="glass-card rounded-[2rem] p-6 sm:p-8 mb-12">
          <h2 className="font-script text-4xl font-bold text-center text-dreamy-gradient mb-5">
            {memoriesContent.promiseTitle}
          </h2>
          <ul className="space-y-3">
            {memoriesContent.promises.map((promise, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: idx * 0.06 }}
                className="flex items-start gap-3 text-sm sm:text-base font-medium text-plum-800 leading-relaxed"
              >
                <CheckCircle2 className="w-5 h-5 text-pink-400 shrink-0 mt-0.5" />
                <span>{promise}</span>
              </motion.li>
            ))}
          </ul>
        </section>

        {/* Final Button */}
        <section className="text-center pb-8">
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.94 }}
            onClick={handleTalkClick}
            className="w-full max-w-xs sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 text-white font-bold text-base sm:text-lg shadow-glow border border-white/70"
          >
            <span>{memoriesContent.finalButtonText}</span>
          </motion.button>

          <AnimatePresence>
            {showTalkCard && (
              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                className="mt-7 glass-card-pink rounded-[2rem] p-6 sm:p-8 max-w-lg mx-auto shadow-glow"
              >
                <h3 className="font-script text-3xl sm:text-4xl font-bold text-dreamy-gradient mb-3">
                  {memoriesContent.finalPopupTitle}
                </h3>
                <p className="text-sm sm:text-base font-semibold text-plum-800 leading-relaxed">
                  {memoriesContent.finalPopupText}
                </p>
                <p className="mt-4 text-xs font-bold text-purple-500">
                  Always yours, Vishu 💖
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>
    </PageTransition>
  )
}
