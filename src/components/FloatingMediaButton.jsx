import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useMedia } from '../context/MediaContext'

export default function FloatingMediaButton() {
  const { isPlaying, hasStarted, audioError, isMuted, togglePlayPause, toggleMute } = useMedia()

  return (
    <div
      className="fixed top-4 right-4 z-50 flex items-center gap-2"
      style={{ top: 'max(1rem, env(safe-area-inset-top, 1rem))' }}
    >
      <AnimatePresence>
        {hasStarted && !audioError && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7, x: 10 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.7, x: 10 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute song' : 'Mute song'}
            title={isMuted ? 'Unmute' : 'Mute'}
            className="glass-pill w-10 h-10 rounded-full flex items-center justify-center text-plum-700 hover:text-blush-500 transition-colors"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </motion.button>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.92 }}
        onClick={togglePlayPause}
        aria-label={isPlaying ? 'Pause song' : 'Play song'}
        title={audioError ? 'Add public/music/song.mp3 to play song' : isPlaying ? 'Pause song' : 'Play song'}
        className="glass-pill pl-2.5 pr-3 sm:pl-3 sm:pr-3.5 h-11 md:h-10 rounded-full flex items-center gap-2 text-xs font-bold text-plum-800 border border-pink-200/80 shadow-glow"
      >
        <span className="relative flex h-7 w-7 md:h-6 md:w-6 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 to-purple-400 text-white shadow-sm">
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5 md:w-3 md:h-3 fill-current" />
          ) : (
            <Play className="w-3.5 h-3.5 md:w-3 md:h-3 fill-current ml-0.5" />
          )}
          {isPlaying && (
            <span className="absolute inset-0 rounded-full bg-pink-400/50 animate-ping" />
          )}
        </span>
        <span className="text-[11px] sm:text-xs">
          {audioError ? 'Add song' : isPlaying ? 'Playing' : 'Paused'}
        </span>
      </motion.button>
    </div>
  )
}
