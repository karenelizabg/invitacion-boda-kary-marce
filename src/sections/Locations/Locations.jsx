import Reveal from '@/components/ui/Reveal'
import Icon from '@/components/ui/Icon'
import { formatTime } from '@/utils/date'
import { mapsLink } from '@/utils/links'
import './Locations.css'

/** Óvalo claro sobre fondo con relieve y, dentro, cada lugar con foto polaroid (con su título), nombre, calle, hora y botón. */
export default function Locations({ data, title = 'Ubicaciones', buttonLabel = 'Ver en Google Maps' }) {
  const { locale } = data.event
  return (
    <section id="ubicaciones" className="places" aria-label={title}>
      <div className="places__oval">
        {Object.entries(data.venues).map(([key, v]) => (
          <article className="place" key={key}>
            {v.photo ? (
              <Reveal className="place__frame polaroid polaroid--cuadrado">
                <img className="place__photo" src={v.photo} alt={v.name} loading="lazy" decoding="async" />
                <h3 className="place__label">{v.label}</h3>
              </Reveal>
            ) : (
              <h3 className="place__label">{v.label}</h3>
            )}
            <p className="place__name">{v.name}</p>
            {v.address && <p className="place__address">{v.address}</p>}
            <p className="place__time">{formatTime(v.time, locale)}</p>
            <a className="place__button" href={mapsLink(v)} target="_blank" rel="noopener noreferrer" aria-label={`${buttonLabel}: ${v.name}`}>
              <Icon name="pin" size={18} />
              {buttonLabel}
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
