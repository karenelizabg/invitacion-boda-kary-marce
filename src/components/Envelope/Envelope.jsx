import { useState } from 'react'
import Photo from '@/components/ui/Photo'
import Names from '@/components/ui/Names'
import './Envelope.css'

/**
 * Pantalla inicial con sobre. Al tocarlo: se abre la solapa, salen la foto y la carta con el mensaje,
 * y la pantalla se desvanece para mostrar la invitación.
 * `onOpen` se llama en el gesto del usuario (ideal para iniciar la música); `onDone` al terminar la animación.
 */
export default function Envelope({ config, couple, onOpen, onDone }) {
  const [stage, setStage] = useState('closed') // closed | opening | leaving

  const handleOpen = () => {
    if (stage !== 'closed') return
    setStage('opening')
    onOpen?.()
    setTimeout(() => setStage('leaving'), 3800)
    setTimeout(() => onDone?.(), 4700)
  }

  return (
    <div className={`envelope-screen is-${stage}`}>
      <button
        type="button"
        className="envelope"
        onClick={handleOpen}
        aria-label={`${config.hint}: invitación de ${couple.displayNames}`}
      >
        <span className="envelope__back" />
        <span className="envelope__photo">
          <Photo src={config.photo} ratio="1 / 1" alt={`Foto de ${couple.displayNames}`} />
        </span>
        <span className="envelope__card">
          <span className="eyebrow">{config.caption}</span>
          <span className="envelope__names script">
            <Names text={couple.displayNames} />
          </span>
          {config.message && <span className="envelope__message">{config.message}</span>}
        </span>
        <span className="envelope__front" />
        <span className="envelope__flap" />
        <span className="envelope__seal">
          <span className="script">
            <Names text={couple.monogram} />
          </span>
        </span>
      </button>
      <p className="envelope-screen__hint">{config.hint}</p>
    </div>
  )
}
