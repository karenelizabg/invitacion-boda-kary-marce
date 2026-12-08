import { getMonthMatrix } from '@/utils/date'
import './MonthCalendar.css'

/** Calendario del mes de la boda con el día resaltado. */
export default function MonthCalendar({ event }) {
  const { cells, weekdays, monthLabel, selectedDay } = getMonthMatrix(event)
  return (
    <div className="calendar" role="img" aria-label={`Calendario de ${monthLabel}, día ${selectedDay} marcado`}>
      <p className="calendar__month">{monthLabel}</p>
      <div className="calendar__grid" aria-hidden="true">
        {weekdays.map((d, i) => (
          <span key={`w${i}`} className="calendar__weekday">
            {d}
          </span>
        ))}
        {cells.map((day, i) => (
          <span key={i} className={`calendar__day ${day === selectedDay ? 'is-selected' : ''}`}>
            {day}
          </span>
        ))}
      </div>
    </div>
  )
}
