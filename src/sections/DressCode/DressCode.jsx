import Section from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'
import './DressCode.css'

export default function DressCode({ title, code, note, avoidColors = [] }) {
  return (
    <Section id="vestimenta" tone="light" className="dress-section">
      <Reveal className="dress">
        <h2 className="dress__title">{title}</h2>
        {code && <p className="dress__code">{code}</p>}
        {avoidColors.length > 0 && (
          <>
            {note && <p className="dress__note">{note}</p>}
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
      </Reveal>
    </Section>
  )
}
