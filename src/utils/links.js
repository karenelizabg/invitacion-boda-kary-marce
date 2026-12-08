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
