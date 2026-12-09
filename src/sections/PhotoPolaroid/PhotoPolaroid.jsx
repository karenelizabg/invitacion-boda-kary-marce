import Section from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'
import '@/components/ui/Polaroid.css'
import './PhotoPolaroid.css'

/** Una foto grande en marco polaroid horizontal. */
export default function PhotoPolaroid({ image, alt = '' }) {
  if (!image) return null
  return (
    <Section id="foto" tone="light" className="photo-polaroid">
      <Reveal className="photo-polaroid__slot">
        <div className="photo-polaroid__frame polaroid polaroid--horizontal">
          <img src={image} alt={alt} loading="lazy" decoding="async" />
        </div>
      </Reveal>
    </Section>
  )
}
