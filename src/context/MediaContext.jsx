import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { mediaConfig } from '../data/content'

const MediaContext = createContext(null)

export function MediaProvider({ children }) {
  const audioRef = useRef(null)
  const userPausedRef = useRef(true)

  const [isPlaying, setIsPlaying] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)
  const [audioError, setAudioError] = useState(false)
  const [isMuted, setIsMuted] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = mediaConfig.defaultVolume
    audio.loop = true

    const handlePlay = () => {
      userPausedRef.current = false
      audio.loop = true
      setIsPlaying(true)
      setHasStarted(true)
    }
    const handlePause = () => {
      setIsPlaying(false)
    }
    const handleEnded = () => {
      // Extra safety net so the song always loops unless the user paused it
      if (!userPausedRef.current) {
        audio.currentTime = 0
        audio.play().catch(() => {})
      }
    }
    const handleError = () => {
      setAudioError(true)
      setIsPlaying(false)
    }
    const handleCanPlay = () => {
      setAudioError(false)
    }

    audio.addEventListener('play', handlePlay)
    audio.addEventListener('pause', handlePause)
    audio.addEventListener('ended', handleEnded)
    audio.addEventListener('error', handleError)
    audio.addEventListener('canplay', handleCanPlay)

    return () => {
      audio.removeEventListener('play', handlePlay)
      audio.removeEventListener('pause', handlePause)
      audio.removeEventListener('ended', handleEnded)
      audio.removeEventListener('error', handleError)
      audio.removeEventListener('canplay', handleCanPlay)
    }
  }, [])

  const startMedia = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return
    setHasStarted(true)
    try {
      userPausedRef.current = false
      audio.volume = mediaConfig.defaultVolume
      audio.muted = false
      setIsMuted(false)
      audio.loop = true
      await audio.play()
      setIsPlaying(true)
      setAudioError(false)
    } catch {
      if (audio.error) {
        setAudioError(true)
      }
    }
  }, [])

  const togglePlayPause = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      try {
        userPausedRef.current = false
        audio.loop = true
        if (!hasStarted) {
          audio.volume = mediaConfig.defaultVolume
        }
        await audio.play()
        setIsPlaying(true)
        setHasStarted(true)
      } catch {
        if (audio.error) {
          setAudioError(true)
        }
      }
    } else {
      userPausedRef.current = true
      audio.pause()
      setIsPlaying(false)
    }
  }, [hasStarted])

  const toggleMute = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    const nextMuted = !audio.muted
    audio.muted = nextMuted
    setIsMuted(nextMuted)
  }, [])

  const value = {
    audioRef,
    isPlaying,
    hasStarted,
    audioError,
    isMuted,
    startMedia,
    togglePlayPause,
    toggleMute,
  }

  return <MediaContext.Provider value={value}>{children}</MediaContext.Provider>
}

export function useMedia() {
  const ctx = useContext(MediaContext)
  if (!ctx) {
    throw new Error('useMedia must be used within a MediaProvider')
  }
  return ctx
}
