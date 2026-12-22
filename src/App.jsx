import React, { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { MediaProvider } from './context/MediaContext'
import BackgroundDecor from './components/BackgroundDecor'
import CursorTrail from './components/CursorTrail'
import FloatingMediaButton from './components/FloatingMediaButton'
import Navbar from './components/Navbar'
import PersistentAudio from './components/PersistentAudio'
import Welcome from './pages/Welcome'
import Sorry from './pages/Sorry'
import MeriMahi from './pages/MeriMahi'
import Poems from './pages/Poems'
import Memories from './pages/Memories'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Welcome />} />
        <Route path="/sorry" element={<Sorry />} />
        <Route path="/meri-mahi" element={<MeriMahi />} />
        <Route path="/poems" element={<Poems />} />
        <Route path="/memories" element={<Memories />} />
        <Route path="*" element={<Welcome />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <MediaProvider>
        <div className="relative min-h-screen w-full overflow-x-hidden">
          <ScrollToTop />
          <BackgroundDecor />
          <CursorTrail />

          {/* Single persistent <audio> mounted OUTSIDE <Routes> */}
          <PersistentAudio />

          <FloatingMediaButton />
          <Navbar />

          <AnimatedRoutes />
        </div>
      </MediaProvider>
    </MotionConfig>
  )
}
