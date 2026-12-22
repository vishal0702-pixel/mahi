import React from 'react'
import { motion } from 'framer-motion'

export default function PageTransition({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 min-h-[100dvh] w-full px-4 sm:px-6 pt-safe pb-safe"
    >
      {children}
    </motion.main>
  )
}
