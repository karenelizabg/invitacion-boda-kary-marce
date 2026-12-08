import Section from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'
import { dateParts, getMonthMatrix } from '@/utils/date'
import './SaveDate.css'

const WEEKDAYS = ['LU', 'MA', 'MI', 'JU', 'VI', 'SÁ', 'DO']

/** Fecha destacada + calendario del mes (lunes a domingo). El día de la boda va dentro de un óvalo a mano. */
export function SaveDateBlock({
  data,
  title,
  showHeadingYear = true,
  showDate = true,
  showCalendar = true,
  calendarOptions = {}, // { hideFirstWeek: true, hideFrom: 12 } oculta esos días del calendario
}) {
  const d = dateParts(data.event)
  const { cells, selectedDay } = getMonthMatrix({ ...data.event, weekStartsOn: 1 })

  const hidden = new Set()
  if (calendarOptions.hideFirstWeek) cells.slice(0, 7).forEach((day) => day && hidden.add(day))
  if (calendarOptions.hideFrom) {
    for (let day = calendarOptions.hideFrom; day <= 31; day++) hidden.add(day)
  }
  // Solo se muestran las semanas que tienen algún día visible (no quedan filas vacías)
  const weeks = []
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7))
  const visibleCells = weeks
    .filter((week) => week.some((day) => day && !hidden.has(day)))
    .flat()

  return (
    <>
      {showDate && (
        <Reveal className="save__date" role="img" aria-label={d.long}>
          <p className="save__month">{d.monthName}</p>
          <div className="save__row">
            <span className="save__side">{d.weekday}</span>
            <span className="save__day">{selectedDay}</span>
            <span className="save__side">{d.year}</span>
          </div>
        </Reveal>
      )}

      {showCalendar && (
        <Reveal className="save__calendar">
          {title && <p className="save__title script">{title}</p>}
          <h2 className="save__heading">
            {d.monthName}
            {showHeadingYear && ` ${d.year}`}
          </h2>
          <div className="save__grid" aria-hidden="true">
            {WEEKDAYS.map((w) => (
              <span key={w} className="save__weekday">
                {w}
              </span>
            ))}
            {visibleCells.map((day, i) => (
              <span key={i} className={`save__cell ${day === selectedDay ? 'is-selected' : ''}`}>
                {day && !hidden.has(day) && day === selectedDay && (
                  <svg viewBox="0 0 24 24" className="save__heart" aria-hidden="true">
                    <path
                      pathLength="1"
                      d="M12 20.5s-8.5-5-8.5-11.2A4.6 4.6 0 0 1 12 6.8a4.6 4.6 0 0 1 8.5 2.5c0 6.2-8.5 11.2-8.5 11.2Z"
                    />
                  </svg>
                )}
                {day && !hidden.has(day) ? day : ''}
              </span>
            ))}
          </div>
        </Reveal>
      )}
    </>
  )
}

export default function SaveDate({ data, title, showHeadingYear = true }) {
  return (
    <Section id="fecha" tone="light" className="paper save">
      <SaveDateBlock data={data} title={title} showHeadingYear={showHeadingYear} />
    </Section>
  )
}
