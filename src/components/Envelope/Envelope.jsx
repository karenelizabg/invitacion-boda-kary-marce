import { useState } from 'react'
import Names from '@/components/ui/Names'
import { img } from '@/utils/assets'
import './Envelope.css'

/**
 * Pantalla inicial con sobre (mismo estilo que la invitación Nardo, en café).
 * Al tocarlo la solapa gira, sale la carta, se asoma la foto y el sobre baja para mostrar la invitación.
 * `onOpen` se llama en el gesto del usuario (ideal para iniciar la música); `onDone` al terminar la animación.
 */
export default function Envelope({ config, couple, onOpen, onDone }) {
  const [stage, setStage] = useState('closed') // closed | opening | leaving

  const handleOpen = () => {
    if (stage !== 'closed') return
    setStage('opening')
    onOpen?.()
    setTimeout(() => setStage('leaving'), 4000) // cuánto se queda abierto el sobre
    setTimeout(() => onDone?.(), 5500) // siempre 1500 después de la línea de arriba
  }

  return (
    <div className={`envelope-screen is-${stage}`}>
      <p className="env__title">{config.title}</p>
      <div className="env">
        <div className="env__part env__back" />
        <div className="env__letter">
          <p className="env__letter-tag">{config.caption}</p>
          <p className="env__letter-names">
            <Names text={couple.displayNames} />
          </p>
        </div>
        {config.photo && (
          <div className="env__photo polaroid polaroid--cuadrado">
            <img src={config.photo} alt={`Foto de ${couple.displayNames}`} />
          </div>
        )}
        <div className="env__part env__pocket env__pocket--left" />
        <div className="env__part env__pocket env__pocket--right" />
        <div className="env__part env__pocket env__pocket--bottom" />
        <div className="env__flapwrap">
          {/* Solapa con la punta redondeada */}
          <svg className="env__flap" viewBox="0 0 1000 592" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 0H1000L544 540Q500 600 456 540Z" />
          </svg>
          <div className="env__lace env__lace--left" />
          <div className="env__lace env__lace--right" />
        </div>
        <img className="env__seal" src={img('sobre-sello.webp')} alt="" />
        <img className="env__flowers" src={img('sobre-flores.webp')} alt="" />
        {/* Toda la superficie del sobre abre la invitación */}
        <button
          type="button"
          className="env__hit"
          onClick={handleOpen}
          aria-label={`${config.hint}: invitación de ${couple.displayNames}`}
        />
        <p className="env__hint" aria-hidden="true">
          {config.hint}
        </p>
      </div>
    </div>
  )
}
