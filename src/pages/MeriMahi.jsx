import React, { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Sparkles } from 'lucide-react'
import { meriMahiContent } from '../data/content'
import PageTransition from '../components/PageTransition'

gsap.registerPlugin(ScrollTrigger)

export default function MeriMahi() {
  const navigate = useNavigate()
  const pageRef = useRef(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !pageRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('.mahi-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.mahi-reveal-group',
          start: 'top 85%',
          once: true,
        },
      })
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <PageTransition>
      <div ref={pageRef} className="max-w-3xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-pill text-xs font-bold text-purple-600 mb-3">
            <span>🌸</span>
            <span>All about you</span>
          </span>
          <h1 className="font-script text-5xl sm:text-6xl font-bold text-dreamy-gradient leading-tight mb-3">
            {meriMahiContent.heading}
          </h1>
          <p className="text-sm sm:text-base text-plum-700/85 font-medium max-w-lg mx-auto">
            {meriMahiContent.subheading}
          </p>
        </div>

        {/* Talents: Drawing, Singing, Reading */}
        <section className="mb-12">
          <div className="text-center mb-6">
            <h2 className="font-script text-4xl font-bold text-plum-800 mb-1">
              {meriMahiContent.talentsTitle}
            </h2>
            <p className="text-sm text-plum-700/80 font-medium">
              {meriMahiContent.talentsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {meriMahiContent.talents.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className={`glass-card rounded-3xl p-6 text-center bg-gradient-to-br ${item.color}`}
              >
                <div className="text-4xl mb-3">{item.emoji}</div>
                <span className="inline-block px-3 py-0.5 rounded-full bg-white/80 text-[11px] font-bold text-pink-500 mb-2 shadow-sm">
                  {item.badge}
                </span>
                <h3 className="font-script text-3xl font-bold text-plum-800 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed font-medium text-plum-700">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Special Card: Proud & Lucky */}
        <motion.section
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative glass-card-pink rounded-[2rem] p-7 sm:p-10 text-center mb-12 shadow-glow overflow-hidden"
        >
          <span aria-hidden="true" className="absolute top-3 left-4 text-2xl opacity-60">✨</span>
          <span aria-hidden="true" className="absolute bottom-3 right-4 text-2xl opacity-60">💖</span>

          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-white/85 text-xs font-bold text-pink-500 mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{meriMahiContent.specialCard.label}</span>
          </div>

          <h2 className="font-script text-4xl sm:text-5xl font-bold text-dreamy-gradient leading-tight mb-4">
            "{meriMahiContent.specialCard.quote}"
          </h2>

          <p className="text-sm sm:text-base leading-relaxed font-semibold text-plum-800 max-w-xl mx-auto">
            {meriMahiContent.specialCard.subtext}
          </p>
        </motion.section>

        {/* Every Side of Her */}
        <section className="mb-12 mahi-reveal-group">
          <div className="text-center mb-6">
            <h2 className="font-script text-4xl font-bold text-plum-800 mb-1">
              {meriMahiContent.qualitiesTitle}
            </h2>
            <p className="text-sm text-plum-700/80 font-medium">
              {meriMahiContent.qualitiesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {meriMahiContent.qualities.map((q) => (
              <div
                key={q.id}
                className="mahi-reveal glass-card rounded-3xl p-5 flex items-start gap-4 hover:shadow-glow transition-shadow"
              >
                <div className="w-12 h-12 shrink-0 rounded-2xl bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center text-2xl shadow-sm">
                  {q.emoji}
                </div>
                <div>
                  <h3 className="font-script text-2xl font-bold text-plum-800 mb-1">
                    {q.title}
                  </h3>
                  <p className="text-sm leading-relaxed font-medium text-plum-700">
                    {q.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Loving Reminders */}
        <section className="mb-12">
          <div className="text-center mb-6">
            <h2 className="font-script text-4xl font-bold text-plum-800">
              {meriMahiContent.loveNotesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {meriMahiContent.loveNotes.map((note, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: (idx % 4) * 0.05 }}
                className="glass-card rounded-2xl px-5 py-4 text-sm font-semibold text-plum-800 leading-relaxed border border-pink-100/90"
              >
                {note}
              </motion.div>
            ))}
          </div>
        </section>

        {/* Next Page Button */}
        <div className="text-center pb-4">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => navigate('/poems')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 text-white font-bold text-sm sm:text-base shadow-dreamy"
          >
            <span>Next: Poems for You ✨</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </PageTransition>
  )
}
