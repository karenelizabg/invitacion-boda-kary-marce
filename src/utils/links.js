import { toEventDate } from './date'

/** Si el lugar tiene enlace de Google Maps se usa; si no, se genera una búsqueda por nombre/dirección. */
export function mapsLink(venue) {
  if (venue.mapsUrl) return venue.mapsUrl
  const query = [venue.name, venue.address].filter(Boolean).join(', ')
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

export function whatsappLink(number, countryCode, text) {
  const digits = String(number).replace(/\D/g, '')
  const full = digits.startsWith(countryCode) && digits.length > 10 ? digits : `${countryCode}${digits}`
  return `https://wa.me/${full}?text=${encodeURIComponent(text)}`
}

/** Enlace para agendar el evento en Google Calendar (dura 8 horas desde `time`). */
export function calendarLink(event, { title, time, location }) {
  const start = toEventDate(event, time)
  const end = new Date(start.getTime() + 8 * 60 * 60 * 1000)
  const stamp = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, '')
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${stamp(start)}/${stamp(end)}`,
    location,
  })
  return `https://calendar.google.com/calendar/render?${params}`
}
