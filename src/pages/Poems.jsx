import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { poemsContent } from '../data/content'
import PageTransition from '../components/PageTransition'
import PoemModal from '../components/PoemModal'

export default function Poems() {
  const navigate = useNavigate()
  const [selectedPoem, setSelectedPoem] = useState(null)

  return (
    <PageTransition>
      <div className="max-w-3xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-9">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-pill text-xs font-bold text-pink-500 mb-3">
            <span>✨</span>
            <span>{poemsContent.poems.length} original poems</span>
          </span>
          <h1 className="font-script text-5xl sm:text-6xl font-bold text-dreamy-gradient leading-tight mb-3">
            {poemsContent.heading}
          </h1>
          <p className="text-sm sm:text-base text-plum-700/85 font-medium max-w-lg mx-auto">
            {poemsContent.subheading}
          </p>
        </div>

        {/* Poem Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mb-12">
          {poemsContent.poems.map((poem, idx) => (
            <motion.button
              key={poem.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: (idx % 4) * 0.05, duration: 0.42 }}
              whileHover={{ y: -4, scale: 1.015 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setSelectedPoem(poem)}
              className="glass-card rounded-3xl p-5 sm:p-6 text-left flex flex-col justify-between gap-3 hover:shadow-glow transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-pink-100 to-purple-100 text-[11px] font-bold text-purple-600">
                    {poem.tag}
                  </span>
                  <span className="text-2xl">{poem.emoji}</span>
                </div>
                <h2 className="font-script text-3xl font-bold text-plum-800 mb-1.5 leading-snug">
                  {poem.title}
                </h2>
                <p className="text-sm text-plum-700/80 font-medium italic">
                  {poem.preview}
                </p>
              </div>
              <span className="text-xs font-bold text-pink-500 mt-1">
                Tap to read poem 💖
              </span>
            </motion.button>
          ))}
        </div>

        {/* Next Page Button */}
        <div className="text-center pb-4">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => navigate('/memories')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 text-white font-bold text-sm sm:text-base shadow-dreamy"
          >
            <span>Next: Our Memories 💖</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      {/* Animated Poem Modal */}
      <PoemModal poem={selectedPoem} onClose={() => setSelectedPoem(null)} />
    </PageTransition>
  )
}
