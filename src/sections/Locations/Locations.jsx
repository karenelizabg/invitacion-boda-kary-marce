import Reveal from '@/components/ui/Reveal'
import Icon from '@/components/ui/Icon'
import { formatTime } from '@/utils/date'
import { mapsLink } from '@/utils/links'
import './Locations.css'

/** Un bloque por lugar: foto con marco polaroid y panel café con tipo, hora, nombre y botón. */
export default function Locations({ data, title = 'Ubicaciones', buttonLabel = 'Ver en Google Maps' }) {
  const { locale } = data.event
  return (
    <section id="ubicaciones" className="places" aria-labelledby="ubicaciones-titulo">
      <Reveal className="places__heading">
        <Icon name="pin" size={34} className="places__heading-pin" />
        <h2 id="ubicaciones-titulo" className="places__title">{title}</h2>
      </Reveal>
      {Object.entries(data.venues).map(([key, v]) => (
        <article className="place" key={key}>
          <Reveal className="place__frame polaroid polaroid--cuadrado">
            {v.photo && <img className="place__photo" src={v.photo} alt={v.name} loading="lazy" decoding="async" />}
          </Reveal>
          <div className="place__panel">
            <div className="place__head">
              <h3 className="place__label">{v.label}</h3>
              <p className="place__time">{formatTime(v.time, locale)}</p>
            </div>
            <p className="place__name">{v.name}</p>
            {v.address && <p className="place__address">{v.address}</p>}
            <a className="place__button" href={mapsLink(v)} target="_blank" rel="noopener noreferrer" aria-label={`${buttonLabel}: ${v.name}`}>
              {buttonLabel}
            </a>
          </div>
        </article>
      ))}
    </section>
  )
}
