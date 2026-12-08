import { useEffect } from 'react'
import Icon from '@/components/ui/Icon'
import './Lightbox.css'

/** Visor de fotos a pantalla completa. `index` = null cuando está cerrado. */
export default function Lightbox({ images, index, onClose, onChange }) {
  useEffect(() => {
    if (index === null) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onChange((index + 1) % images.length)
      if (e.key === 'ArrowLeft') onChange((index - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, images.length, onClose, onChange])

  if (index === null) return null
  const current = images[index]

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Galería" onClick={onClose}>
      <button type="button" className="lightbox__close" onClick={onClose} aria-label="Cerrar">
        <Icon name="close" />
      </button>
      <img src={current.src} alt={current.alt || ''} onClick={(e) => e.stopPropagation()} />
      {images.length > 1 && (
        <div className="lightbox__nav" onClick={(e) => e.stopPropagation()}>
          <button type="button" onClick={() => onChange((index - 1 + images.length) % images.length)}>
            Anterior
          </button>
          <span>
            {index + 1} / {images.length}
          </span>
          <button type="button" onClick={() => onChange((index + 1) % images.length)}>
            Siguiente
          </button>
        </div>
      )}
    </div>
  )
}
