import { useEffect, useRef } from 'react'

/**
 * Escribe en el elemento la variable CSS `--draw` (0 a 1) según cuánto ha pasado
 * por la pantalla al hacer scroll; lo ya recorrido se queda. Al llegar a la mitad
 * (donde está el punto) pone `data-reached`. Con `prefers-reduced-motion` queda completo.
 */
export function useScrollProgress() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--draw', '1')
      el.dataset.reached = ''
      return undefined
    }
    let frame = 0
    let drawn = 0
    const update = () => {
      frame = 0
      const { top, height } = el.getBoundingClientRect()
      // la punta del trazo va a 60% de la altura de la pantalla
      const progress = Math.min(1, (window.innerHeight * 0.6 - top) / height)
      drawn = Math.max(drawn, progress)
      el.style.setProperty('--draw', drawn.toFixed(3))
      if (drawn >= 0.5) el.dataset.reached = ''
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return ref
}
