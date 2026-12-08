import Reveal from '@/components/ui/Reveal'
import Photo from '@/components/ui/Photo'
import './PhotoBanner.css'

/** Foto a todo el ancho de la invitación. Sin `image` muestra un marco vacío. */
export default function PhotoBanner({ data, image, alt, ratio = '4 / 5' }) {
  return (
    <section className="banner">
      <Reveal>
        <Photo src={image} alt={alt || `Foto de ${data.couple.displayNames}`} ratio={ratio} className="banner__photo" />
      </Reveal>
    </section>
  )
}
