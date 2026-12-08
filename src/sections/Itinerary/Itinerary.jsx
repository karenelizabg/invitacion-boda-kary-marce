import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import Icon from '@/components/ui/Icon'
import { formatTime } from '@/utils/date'
import './Itinerary.css'

/**
 * Línea de tiempo. Incluye ceremonia y recepción automáticamente (desde `venues`)
 * y se pueden sumar eventos extra con `items: [{ time, title, description, icon }]`.
 */
export default function Itinerary({ data, title, eyebrow, items = [], includeVenues = true }) {
  const locale = data.event.locale
  const fromVenues = includeVenues
    ? Object.values(data.venues).map((v) => ({
        time: v.time,
        title: v.label,
        description: v.name,
        icon: v.icon,
      }))
    : []

  const all = [...fromVenues, ...items].sort((a, b) => a.time.localeCompare(b.time))

  return (
    <Section id="itinerario" tone="alt">
      <SectionHeading eyebrow={eyebrow} title={title} />
      <ol className="timeline">
        {all.map((item, i) => (
          <Reveal as="li" key={`${item.time}-${item.title}`} delay={i * 100} className="timeline__item">
            <span className="timeline__icon">
              <Icon name={item.icon || 'heart'} size={24} strokeWidth={1.2} />
            </span>
            <time className="timeline__time">{formatTime(item.time, locale)}</time>
            <h3 className="timeline__title">{item.title}</h3>
            {item.description && <p className="timeline__desc">{item.description}</p>}
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
