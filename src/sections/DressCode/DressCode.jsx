import Section from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'
import BowCard from '@/components/ui/BowCard'
import './DressCode.css'

/** Tarjeta blanca con moño y sello sobre una tarjeta café inclinada (BowCard). */
export default function DressCode({ title, code, note, colorsLabel = 'Colores reservados', avoidColors = [] }) {
  return (
    <Section id="vestimenta" tone="light" className="dress-section">
      <Reveal>
        <BowCard>
          <h2 className="dress__title">{title}</h2>
          {code && <p className="dress__code">{code}</p>}
          {avoidColors.length > 0 && (
            <>
              {note && <p className="dress__note">{note}</p>}
              {colorsLabel && <p className="dress__label">{colorsLabel}</p>}
              <ul className="dress__colors">
                {avoidColors.map((c) => (
                  <li key={c.name}>
                    <span className="dress__swatch" style={{ backgroundColor: c.hex }} aria-hidden="true" />
                    <span>{c.name}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </BowCard>
      </Reveal>
    </Section>
  )
}
