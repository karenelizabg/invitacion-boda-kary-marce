import Names from '@/components/ui/Names'
import Section from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'
import Photo from '@/components/ui/Photo'
import { dateParts } from '@/utils/date'
import './Closing.css'

export default function Closing({ data, message, signature, photo }) {
  const d = dateParts(data.event)
  return (
    <Section id="despedida" tone="light" className="closing">
      <Reveal className="closing__inner">
        {photo && (
          <figure className="closing__polaroid polaroid polaroid--tradicional">
            <Photo src={photo} alt={data.couple.displayNames} ratio="2 / 3" className="closing__photo" />
          </figure>
        )}
        {message && <p className="closing__message">{message}</p>}
        <p className="closing__names script"><Names text={signature || data.couple.displayNames} /></p>
        <p className="eyebrow">
          {d.day} · {d.month} · {d.year}
        </p>
      </Reveal>
    </Section>
  )
}
