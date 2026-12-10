import { useState } from 'react'
import Names from '@/components/ui/Names'
import { img } from '@/utils/assets'
import { dateParts } from '@/utils/date'
import './Envelope.css'

/**
 * Pantalla inicial con sobre (mismo estilo que la invitación Nardo, en café).
 * Al tocarlo la solapa gira, sale la carta, se asoma la foto y el sobre baja para mostrar la invitación.
 * `onOpen` se llama en el gesto del usuario (ideal para iniciar la música); `onDone` al terminar la animación.
 */
export default function Envelope({ config, couple, event, onOpen, onDone }) {
  const [stage, setStage] = useState('closed') // closed | opening | leaving
  // La fecha se toma de `event.date`, así nunca queda distinta al resto de la invitación.
  const { day, month, year } = dateParts(event)
  const date = config.date || `${day} · ${month} · ${year}`

  const handleOpen = () => {
    if (stage !== 'closed') return
    setStage('opening')
    onOpen?.()
    setTimeout(() => setStage('leaving'), 3700) // cuánto se queda abierto el sobre
    setTimeout(() => onDone?.(), 5200) // siempre 1500 después de la línea de arriba
  }

  return (
    <div className={`envelope-screen is-${stage}`}>
      <div className="env__title">
        <p className="env__title-names">
          <Names text={couple.displayNames} />
        </p>
        <p className="env__title-date">{date}</p>
      </div>
      <div className="env">
        <div className="env__part env__back" />
        <div className="env__letter">
          {config.caption && <p className="env__letter-tag">{config.caption}</p>}
          <p className="env__letter-names">
            <Names text={couple.displayNames} />
          </p>
        </div>
        {/* Ramitos de gypsophila: dos a cada lado, detrás de la polaroid y de los alcatraces.
            (Los del frente del sobre, 'l3' y 'r3', y los metidos en el corazón ya no se usan.) */}
        {['l1', 'l2', 'r2', 'r1'].map((k) => (
          <img key={k} className={`env__baby env__baby--${k}`} src={img('sobre-flor.webp')} alt="" />
        ))}
        {config.photo && (
          <div className="env__photo polaroid polaroid--cuadrado">
            <img src={config.photo} alt={`Foto de ${couple.displayNames}`} />
          </div>
        )}
        <div className="env__part env__pocket env__pocket--left" />
        <div className="env__part env__pocket env__pocket--right" />
        <div className="env__part env__pocket env__pocket--bottom" />
        {/* Dobleces finos del sobre: una línea de luz y otra de sombra, siempre de 1 px */}
        <svg className="env__part env__creases" viewBox="0 0 100 74" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0L50 42.9M100 0L50 42.9M0 74L50 42.9L100 74" className="env__crease-shade" />
          <path d="M0 0L50 42.9M100 0L50 42.9M0 74L50 42.9L100 74" className="env__crease-light" transform="translate(0 0.4)" />
        </svg>
        <div className="env__flapwrap">
          {/* Solapa con la punta redondeada */}
          <svg className="env__flap" viewBox="0 0 1000 592" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="env-flap-light" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff" stopOpacity="0.2" />
                <stop offset="1" stopColor="#000" stopOpacity="0.1" />
              </linearGradient>
              <clipPath id="env-flap-clip">
                <path d="M0 0H1000L544 540Q500 600 456 540Z" />
              </clipPath>
            </defs>
            <path d="M0 0H1000L544 540Q500 600 456 540Z" />
            {/* Textura de papel de la solapa, mezclada con el color */}
            <image
              className="env__flap-tex"
              href={img('sobre-papel.jpg')}
              width="1000"
              height="740"
              preserveAspectRatio="none"
              clipPath="url(#env-flap-clip)"
            />
            <path className="env__flap-light" d="M0 0H1000L544 540Q500 600 456 540Z" />
          </svg>
          <div className="env__lace env__lace--left" />
          <div className="env__lace env__lace--right" />
        </div>
        {/* Sobre cerrado (foto); al tocarlo se funde con el sobre animado de abajo */}
        <img className="env__closed" src={img('sobre-17.webp')} alt="" />
        <img className="env__seal" src={img('sello-mk.webp')} alt="" />
        <img className="env__flowers" src={img('sobre-alcatraces.webp')} alt="" />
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
