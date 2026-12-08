import { useState } from 'react'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import Button from '@/components/ui/Button'
import Icon from '@/components/ui/Icon'
import './Gifts.css'

/** opciones: { icon, title, description, url?, details?: [{ label, value }] }
 *  Acordeón: una opción abierta a la vez; la primera empieza abierta. */
export default function Gifts({ title, eyebrow, message, options = [] }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <Section id="regalos" tone="light">
      <SectionHeading eyebrow={eyebrow} title={title} subtitle={message} />
      <Reveal className="gifts">
        {options.map((o, i) => {
          const isOpen = openIndex === i
          const panelId = `gift-panel-${i}`
          return (
            <div key={o.title} className={`gift${isOpen ? ' gift--open' : ''}`}>
              <button
                type="button"
                className="gift__tab"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : i)}
              >
                <Icon name={o.icon || 'gift'} size={20} strokeWidth={1.2} className="gift__icon" />
                <span className="gift__title">{o.title}</span>
                <span className="gift__chevron" aria-hidden="true" />
              </button>

              <div id={panelId} className="gift__panel" role="region" hidden={!isOpen}>
                {o.description && <p className="gift__desc">{o.description}</p>}
                {o.details?.length > 0 && (
                  <dl className="gift__details">
                    {o.details.map((d) => (
                      <div key={d.label}>
                        <dt>{d.label}</dt>
                        <dd>{d.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {o.url && (
                  <Button href={o.url} variant="outline">
                    Ver mesa
                  </Button>
                )}
              </div>
            </div>
          )
        })}
      </Reveal>
    </Section>
  )
}
