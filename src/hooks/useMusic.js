import { useCallback, useRef, useState } from 'react'
import { music } from '../data/messages.js'

/** Audio state: 'off' | 'on' | 'missing'. Never throws, never autoplays. */
export function useMusic() {
  const audioRef = useRef(null)
  const [status, setStatus] = useState('off')

  const play = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = music.volume
    try {
      await audio.play()
      setStatus('on')
    } catch (error) {
      // NotSupportedError: file missing or unreadable. NotAllowedError: the
      // browser wants another tap. AbortError: paused before it could start.
      setStatus(error?.name === 'NotSupportedError' ? 'missing' : 'off')
    }
  }, [])

  const toggle = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) play()
    else {
      audio.pause()
      setStatus('off')
    }
  }, [play])

  return { audioRef, status, play, toggle }
}
