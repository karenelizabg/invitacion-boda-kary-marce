import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Música de fondo. `available` pasa a false si no hay archivo o no se puede cargar,
 * así el botón de música simplemente no aparece.
 */
export function useAudio({ enabled, src, volume = 0.5, loop = true } = {}) {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [available, setAvailable] = useState(Boolean(enabled && src))

  useEffect(() => {
    if (!enabled || !src) {
      setAvailable(false)
      return undefined
    }
    const el = new Audio(src)
    el.loop = loop
    el.volume = volume
    el.preload = 'auto'
    const onError = () => setAvailable(false)
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    el.addEventListener('error', onError)
    el.addEventListener('play', onPlay)
    el.addEventListener('pause', onPause)
    ref.current = el
    setAvailable(true)
    return () => {
      el.pause()
      el.removeEventListener('error', onError)
      el.removeEventListener('play', onPlay)
      el.removeEventListener('pause', onPause)
      ref.current = null
    }
  }, [enabled, src, volume, loop])

  const play = useCallback(() => {
    ref.current?.play().catch(() => {})
  }, [])
  const pause = useCallback(() => ref.current?.pause(), [])
  const toggle = useCallback(() => {
    if (!ref.current) return
    if (ref.current.paused) play()
    else pause()
  }, [play, pause])

  return { available, playing, play, pause, toggle }
}
