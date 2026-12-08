import Section from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'
import Button from '@/components/ui/Button'
import { dateParts, getMonthMatrix } from '@/utils/date'
import { calendarLink } from '@/utils/links'
import './Calendar.css'

/** Franja café oscuro: mes y año, días del mes (lunes a domingo), corazón en el día y botón para agendar. */
export default function Calendar({ data, buttonLabel = 'Agregar al calendario' }) {
  const d = dateParts(data.event)
  const { cells, selectedDay } = getMonthMatrix({ ...data.event, weekStartsOn: 1 })

  // El título ocupa los huecos antes del día 1; si no caben (menos de 3), va en su propia fila.
  const offset = cells.indexOf(1)
  const inline = offset >= 3
  const days = cells.slice(inline ? offset : 0)

  const venue = data.venues.ceremony
  const href = calendarLink(data.event, {
    title: `Boda de ${data.couple.displayNames}`,
    time: venue.time,
    location: [venue.name, venue.address].filter(Boolean).join(', '),
  })

  return (
    <Section id="calendario" tone="dark" className="datebar">
      <Reveal className="datebar__reveal">
        <div className="datebar__grid" role="img" aria-label={d.long}>
          <p className="datebar__title" style={{ gridColumn: `span ${inline ? offset : 7}` }}>
            {d.monthName} {d.year}
          </p>
          {days.map((day, i) => (
            <span key={i} className="datebar__day">
              {day === selectedDay && (
                <svg viewBox="0 0 24 24" className="datebar__heart" aria-hidden="true">
                  <path
                    pathLength="1"
                    d="M12 20.5s-8.5-5-8.5-11.2A4.6 4.6 0 0 1 12 6.8a4.6 4.6 0 0 1 8.5 2.5c0 6.2-8.5 11.2-8.5 11.2Z"
                  />
                </svg>
              )}
              {day}
            </span>
          ))}
        </div>
        <Button href={href} className="datebar__button">
          {buttonLabel}
        </Button>
      </Reveal>
    </Section>
  )
}
