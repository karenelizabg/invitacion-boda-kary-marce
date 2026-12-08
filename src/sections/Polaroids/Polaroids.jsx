import Reveal from '@/components/ui/Reveal'
import Photo from '@/components/ui/Photo'
import FamilyList from '@/sections/Family/FamilyList'
import './Polaroids.css'

/**
 * Collage: tarjeta con padres y padrinos (`showFamily`) y fotos tipo polaroid escalonadas debajo,
 * un poco encimadas e inclinadas. Sin `src` queda el marco vacío.
 */
export default function Polaroids({ data, images = [], showFamily = false }) {
  return (
    <section className="polaroids">
      {showFamily && (
        <div id="familia" className="polaroids__card">
          <FamilyList groups={data.family.groups} />
        </div>
      )}
      {images.map((image, i) => (
        <Reveal key={i} delay={i * 150} className="polaroids__item">
          <figure className="polaroids__frame polaroid polaroid--tradicional">
            <Photo src={image.src} alt={image.alt || `Foto de ${data.couple.displayNames}`} ratio="4 / 5" />
          </figure>
        </Reveal>
      ))}
    </section>
  )
}
