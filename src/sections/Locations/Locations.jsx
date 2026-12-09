import SectionHeading from '@/components/ui/SectionHeading'
import Icon from '@/components/ui/Icon'
import { useInView } from '@/hooks/useInView'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { formatTime } from '@/utils/date'
import { mapsLink } from '@/utils/links'
import '@/components/ui/Polaroid.css'
import './Locations.css'

/** Línea de tiempo en zigzag: un evento por lugar de `data.venues`, alternando de lado. */
export default function Locations({ data, eyebrow, title, buttonLabel = 'Cómo llegar' }) {
  const { locale } = data.event
  return (
    <section id="ubicaciones" className="places" aria-label={title || eyebrow}>
      <div className="zigzag">
        <SectionHeading eyebrow={eyebrow} title={title} ornament={false} />
        {Object.entries(data.venues).map(([key, venue], i) => (
          <TimelineEvent key={key} venue={venue} locale={locale} buttonLabel={buttonLabel} mirrored={i % 2 === 1} />
        ))}
      </div>
    </section>
  )
}

/** Foto de un lado de la línea; nombre, hora, datos y botón del otro. `mirrored` invierte los lados. */
function TimelineEvent({ venue, locale, buttonLabel, mirrored }) {
  const lineRef = useScrollProgress()
  const [eventRef, inView] = useInView({ threshold: 0.3 })
  const [hour, period] = formatTime(venue.time, locale).split(' ')

  return (
    <div ref={lineRef} className="zigzag__part">
      <article ref={eventRef} className={`event${mirrored ? ' event--mirrored' : ''}${inView ? ' is-visible' : ''}`}>
        <span className="event__dot" aria-hidden="true" />
        <div className="event__when">
          {venue.photo && (
            <div className="event__photo polaroid polaroid--cuadrado">
              <img src={venue.photo} alt={venue.name} loading="lazy" decoding="async" />
            </div>
          )}
        </div>
        <div className="event__details">
          <h3 className="event__label">{venue.label}</h3>
          <p className="event__time">
            {hour} <span>{period}</span>
          </p>
          <p className="event__name">{venue.name}</p>
          {venue.address && <p className="event__address">{venue.address}</p>}
          <a
            className="event__button"
            href={mapsLink(venue)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${buttonLabel}: ${venue.name}`}
          >
            <Icon name="pin" size={12} />
            {buttonLabel}
          </a>
        </div>
      </article>
    </div>
  )
}
