// Utilidades de fecha. Todo se calcula desde `event` en src/data/index.js.
// Las fechas "de calendario" se formatean en UTC para evitar corrimientos por zona horaria.

const noonUTC = (date) => new Date(`${date}T12:00:00Z`)

/** Date absoluto del evento (usa utcOffset de la configuración). */
export function toEventDate(event, time = '00:00') {
  return new Date(`${event.date}T${time}:00${event.utcOffset || 'Z'}`)
}

export function dateParts(event) {
  const d = noonUTC(event.date)
  const fmt = (opts) => new Intl.DateTimeFormat(event.locale, { timeZone: 'UTC', ...opts }).format(d)
  return {
    day: fmt({ day: '2-digit' }),
    month: fmt({ month: '2-digit' }),
    monthName: fmt({ month: 'long' }),
    year: fmt({ year: 'numeric' }),
    weekday: fmt({ weekday: 'long' }),
    long: fmt({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
  }
}

/** "17:00" -> "5:00 p.m." según el locale. */
export function formatTime(time, locale) {
  if (!time) return ''
  const [h, m] = time.split(':').map(Number)
  // En español se arma a mano: Safari y Chrome no escriben igual el "p.m."
  if (locale?.startsWith('es')) {
    return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'a.m.' : 'p.m.'}`
  }
  return new Intl.DateTimeFormat(locale, {
    timeZone: 'UTC',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(Date.UTC(1970, 0, 1, h, m)))
}

export function formatDeadline(date, locale) {
  if (!date) return ''
  return new Intl.DateTimeFormat(locale, {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(noonUTC(date))
}

/** Matriz del mes del evento para dibujar un calendario. */
export function getMonthMatrix(event) {
  const [y, m, d] = event.date.split('-').map(Number)
  const start = event.weekStartsOn ?? 0
  const firstWeekday = new Date(Date.UTC(y, m - 1, 1)).getUTCDay()
  const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate()
  const offset = (firstWeekday - start + 7) % 7

  const cells = [...Array(offset).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)]
  while (cells.length % 7 !== 0) cells.push(null)

  // 2023-01-01 fue domingo.
  const weekdays = Array.from({ length: 7 }, (_, i) =>
    new Intl.DateTimeFormat(event.locale, { timeZone: 'UTC', weekday: 'narrow' })
      .format(new Date(Date.UTC(2023, 0, 1 + ((i + start) % 7))))
      .toUpperCase(),
  )

  const monthLabel = new Intl.DateTimeFormat(event.locale, { timeZone: 'UTC', month: 'long', year: 'numeric' }).format(
    noonUTC(event.date),
  )

  return { cells, weekdays, monthLabel, selectedDay: d }
}
