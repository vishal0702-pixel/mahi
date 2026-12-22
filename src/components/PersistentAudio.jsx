import React from 'react'
import { mediaConfig } from '../data/content'
import { useMedia } from '../context/MediaContext'

/**
 * Single persistent <audio> element mounted OUTSIDE <Routes>.
 * Keeps playing the song continuously in a loop at middle volume (0.5)
 * across every page without restarting or stopping.
 */
export default function PersistentAudio() {
  const { audioRef } = useMedia()

  return (
    <audio
      ref={audioRef}
      src={mediaConfig.musicSrc}
      loop
      preload="auto"
      aria-hidden="true"
    />
  )
}
