import Reveal from '@/components/ui/Reveal'
import Photo from '@/components/ui/Photo'
import './Polaroids.css'

/** Dos (o más) fotos con marco tipo polaroid, ligeramente inclinadas. Sin `src` queda el marco vacío. */
export default function Polaroids({ data, images = [] }) {
  return (
    <section className="polaroids">
      {images.map((image, i) => (
        <Reveal key={i} delay={i * 150} className="polaroids__item">
          <figure className="polaroids__frame">
            <Photo src={image.src} alt={image.alt || `Foto de ${data.couple.displayNames}`} ratio="4 / 5" />
          </figure>
        </Reveal>
      ))}
    </section>
  )
}
