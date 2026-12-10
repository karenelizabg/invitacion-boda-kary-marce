import Section from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'
import Photo from '@/components/ui/Photo'
import { dateParts } from '@/utils/date'
import './Closing.css'

export default function Closing({ data, message, highlight, photo }) {
  const d = dateParts(data.event)
  const date = `${d.day} / ${d.month} / ${d.year}`
  return (
    <Section id="despedida" tone="light" className="closing">
      <Reveal className="closing__inner">
        {photo && (
          <figure className="closing__polaroid polaroid polaroid--tradicional">
            <Photo src={photo} alt={data.couple.displayNames} ratio="2 / 3" className="closing__photo" />
            {/* Fecha escrita en la franja blanca de la polaroid */}
            <figcaption className="closing__date">{date}</figcaption>
          </figure>
        )}
        {message && <p className="closing__message">{message}</p>}
        {highlight && <p className="closing__message closing__message--highlight">{highlight}</p>}
        {!photo && <p className="eyebrow">{date}</p>}
      </Reveal>
    </Section>
  )
}
