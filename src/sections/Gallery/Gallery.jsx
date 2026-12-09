import { useState } from 'react'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import Photo from '@/components/ui/Photo'
import Lightbox from '@/components/Lightbox/Lightbox'
import './Gallery.css'

// Marcos polaroid con proporción fija; el escalonado lo da el CSS.
const RATIO = '4 / 5'
// Foto horizontal grande (`wide: true` en src/data/index.js)
const WIDE_RATIO = '3 / 2'

export default function Gallery({ title, eyebrow, images = [], placeholders = 6 }) {
  const [open, setOpen] = useState(null)
  const items = images.length ? images : Array.from({ length: placeholders }, () => ({ src: '', alt: '' }))
  const viewable = images.filter((i) => i.src)
  // Las verticales se escalonan entre sí, sin importar dónde vaya la horizontal
  const verticals = items.filter((i) => !i.wide)

  return (
    <Section id="galeria" tone="light" className="gallery-section">
      <SectionHeading eyebrow={eyebrow} title={title} />
      <div className="gallery">
        {items.map((img, i) => (
          <Reveal key={i} delay={(i % 2) * 120} className={`gallery__item${img.wide ? ' gallery__item--wide' : verticals.indexOf(img) % 2 ? ' gallery__item--right' : ''}`}>
            <figure className={`gallery__frame polaroid polaroid--${img.wide ? 'horizontal' : 'tradicional'}`}>
              <Photo
                src={img.src}
                alt={img.alt}
                ratio={img.wide ? WIDE_RATIO : RATIO}
                onClick={() => setOpen(viewable.indexOf(img))}
              />
            </figure>
          </Reveal>
        ))}
      </div>
      <Lightbox images={viewable} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </Section>
  )
}
