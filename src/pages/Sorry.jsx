import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { sorryContent } from '../data/content'
import PageTransition from '../components/PageTransition'
import FlipCard from '../components/FlipCard'

export default function Sorry() {
  const navigate = useNavigate()

  const fullText = useMemo(() => {
    return [
      sorryContent.letterSalutation,
      '',
      ...sorryContent.letterParagraphs.flatMap((p) => [p, '']),
      sorryContent.letterSignOff,
      sorryContent.letterSignature,
    ].join('\n')
  }, [])

  const [charCount, setCharCount] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return fullText.length
    }
    return 0
  })

  const isDone = charCount >= fullText.length

  useEffect(() => {
    if (isDone) return
    const timer = setInterval(() => {
      setCharCount((prev) => {
        if (prev >= fullText.length) {
          clearInterval(timer)
          return prev
        }
        return prev + 2
      })
    }, 24)
    return () => clearInterval(timer)
  }, [fullText.length, isDone])

  const revealAll = () => {
    if (!isDone) setCharCount(fullText.length)
  }

  const visibleText = fullText.slice(0, charCount)
  const paragraphs = visibleText.split('\n')

  return (
    <PageTransition>
      <div className="max-w-2xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-pill text-xs font-bold text-pink-500 mb-3">
            <span>🥺</span>
            <span>From my heart</span>
          </span>
          <h1 className="font-script text-5xl sm:text-6xl font-bold text-dreamy-gradient leading-tight mb-3">
            {sorryContent.heading}
          </h1>
          <p className="text-sm sm:text-base text-plum-700/85 font-medium max-w-lg mx-auto">
            {sorryContent.subheading}
          </p>
        </div>

        {/* Typewriter Letter Card */}
        <motion.div
          onClick={revealAll}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-[1.75rem] sm:rounded-[2rem] p-5 sm:p-9 mb-10 sm:mb-12 cursor-pointer relative overflow-hidden"
          title={!isDone ? 'Tap to show the full letter' : undefined}
        >
          <span
            aria-hidden="true"
            className="absolute top-4 right-5 text-2xl opacity-50 select-none"
          >
            💌
          </span>

          <div className="space-y-3 text-[15px] sm:text-base leading-relaxed font-medium text-plum-800 min-h-[260px]">
            {paragraphs.map((line, i) => {
              const isLast = i === paragraphs.length - 1
              if (line === '') return <div key={i} className="h-1.5" />

              const isSalutation = i === 0
              const isSignature = line === sorryContent.letterSignature

              return (
                <p
                  key={i}
                  className={
                    isSalutation || isSignature
                      ? 'font-script text-2xl sm:text-3xl font-bold text-blush-500'
                      : line === sorryContent.letterSignOff
                        ? 'text-purple-600 font-semibold pt-2'
                        : ''
                  }
                >
                  {line}
                  {isLast && !isDone && <span className="typewriter-caret" />}
                </p>
              )
            })}
          </div>

          {!isDone && (
            <div className="mt-5 text-center">
              <span className="inline-block px-3.5 py-1 rounded-full bg-pink-100/90 text-xs font-bold text-pink-600">
                Tap anywhere to read the whole letter instantly 💗
              </span>
            </div>
          )}
        </motion.div>

        {/* Flip Cards Section */}
        <div className="text-center mb-6">
          <h2 className="font-script text-4xl sm:text-5xl font-bold text-plum-800 mb-2">
            {sorryContent.flipSectionTitle}
          </h2>
          <p className="text-sm text-plum-700/80 font-medium">
            {sorryContent.flipSectionSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mb-12">
          {sorryContent.flipCards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.06, duration: 0.45 }}
            >
              <FlipCard card={card} />
            </motion.div>
          ))}
        </div>

        {/* Next Page Button */}
        <div className="text-center pb-4">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => navigate('/meri-mahi')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 text-white font-bold text-sm sm:text-base shadow-dreamy"
          >
            <span>Next: Mahi 🌸</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </PageTransition>
  )
}
