// Registro de secciones: `type` en src/data/index.js  →  componente.
// Para crear una sección nueva: crea su carpeta, expórtala aquí y úsala en `sections` del archivo central.
import Hero from './Hero/Hero'
import CoupleIntro from './CoupleIntro/CoupleIntro'
import Calendar from './Calendar/Calendar'
import SaveDate from './SaveDate/SaveDate'
import PhotoBanner from './PhotoBanner/PhotoBanner'
import PhotoPolaroid from './PhotoPolaroid/PhotoPolaroid'
import Polaroids from './Polaroids/Polaroids'
import Countdown from './Countdown/Countdown'
import Itinerary from './Itinerary/Itinerary'
import Locations from './Locations/Locations'
import Family from './Family/Family'
import Gallery from './Gallery/Gallery'
import DressCode from './DressCode/DressCode'
import Gifts from './Gifts/Gifts'
import Rsvp from './Rsvp/Rsvp'
import Closing from './Closing/Closing'

export const sectionRegistry = {
  hero: Hero,
  couple: CoupleIntro,
  calendar: Calendar,
  saveDate: SaveDate,
  photo: PhotoBanner,
  photoPolaroid: PhotoPolaroid,
  polaroids: Polaroids,
  countdown: Countdown,
  itinerary: Itinerary,
  locations: Locations,
  family: Family,
  gallery: Gallery,
  dressCode: DressCode,
  gifts: Gifts,
  rsvp: Rsvp,
  closing: Closing,
}
