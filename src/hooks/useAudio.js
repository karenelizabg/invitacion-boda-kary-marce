import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Música de fondo. `available` pasa a false si no hay archivo o no se puede cargar,
 * así el botón de música simplemente no aparece.
 */
export function useAudio({ enabled, src, volume = 0.5, loop = true, startAt = 0 } = {}) {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [available, setAvailable] = useState(Boolean(enabled && src))

  useEffect(() => {
    if (!enabled || !src) {
      setAvailable(false)
      return undefined
    }
    const el = new Audio(src)
    // El `loop` nativo regresa al segundo 0; con `startAt` se repite a mano desde ese punto.
    el.loop = loop && !startAt
    el.volume = volume
    // 'none': la canción (7 MB) se descarga hasta que el invitado abre el sobre, no al cargar la página
    el.preload = 'none'
    const onError = () => setAvailable(false)
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const toStart = () => {
      el.currentTime = startAt
    }
    const onEnded = () => {
      if (!loop) return
      toStart()
      el.play().catch(() => {})
    }
    if (startAt) {
      el.addEventListener('loadedmetadata', toStart, { once: true })
      el.addEventListener('ended', onEnded)
    }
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
      el.removeEventListener('loadedmetadata', toStart)
      el.removeEventListener('ended', onEnded)
      ref.current = null
    }
  }, [enabled, src, volume, loop, startAt])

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
