import Icon from '@/components/ui/Icon'
import { dateParts } from '@/utils/date'
import './Hero.css'

export default function Hero({ data, eyebrow, image, imageShiftX = 0, showDate = true, showScrollHint = true, showGuide = false }) {
  const { partners, separator } = data.couple
  const d = dateParts(data.event)

  return (
    <header className={`hero ${image ? 'hero--image' : ''}`} id="inicio">
      {image && (
        <div className="hero__bg" style={{ backgroundImage: `url(${image})`, '--shift-x': `${imageShiftX}px` }} />
      )}
      <div className="hero__inner">
        {eyebrow && <p className="eyebrow hero__eyebrow">{eyebrow}</p>}
        <h1 className="hero__names">
          <span className="script hero__name">{partners[0].name}</span>
          <span className="script hero__amp">{separator}</span>
          <span className="script hero__name">{partners[1].name}</span>
        </h1>
        {showDate && (
          <p className="hero__date" aria-label={d.long}>
            <span>{d.day}</span>
            <i />
            <span>{d.month}</span>
            <i />
            <span>{d.year}</span>
          </p>
        )}
      </div>
      {/* Guía de simetría: solo en desarrollo, nunca sale en la versión publicada */}
      {import.meta.env.DEV && showGuide && <span className="hero__guide" aria-hidden="true" />}
      {showScrollHint && (
        <button
          type="button"
          className="hero__scroll"
          aria-label="Continuar"
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        >
          <Icon name="chevron" size={26} />
        </button>
      )}
    </header>
  )
}
