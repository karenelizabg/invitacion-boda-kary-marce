import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import './DressCode.css'

// Sello con borde dentado (como en la referencia). Los colores claros se dibujan con contorno punteado.
function Scallop({ color }) {
  const teeth = 28
  const pts = []
  for (let i = 0; i < teeth * 2; i++) {
    const angle = (i * Math.PI) / teeth - Math.PI / 2
    const radius = i % 2 === 0 ? 48 : 43
    pts.push(`${(50 + radius * Math.cos(angle)).toFixed(2)},${(50 + radius * Math.sin(angle)).toFixed(2)}`)
  }
  const light = color.toUpperCase() === '#FFFFFF'
  return (
    <svg className="dress__swatch" viewBox="0 0 100 100" aria-hidden="true">
      <polygon
        points={pts.join(' ')}
        fill={light ? 'none' : color}
        stroke={light ? 'var(--c-text)' : 'none'}
        strokeWidth={light ? 0.9 : 0}
        strokeDasharray={light ? '1.2 1.4' : undefined}
      />
    </svg>
  )
}

export default function DressCode({ title, eyebrow, code, note, avoidColors = [] }) {
  return (
    <Section id="vestimenta" tone="light">
      <SectionHeading eyebrow={eyebrow} title={title} />
      <Reveal className="dress">
        {code && <p className="dress__code">{code}</p>}
        {avoidColors.length > 0 && (
          <>
            {note && <p className="dress__note">{note}</p>}
            <ul className="dress__colors">
              {avoidColors.map((c) => (
                <li key={c.name}>
                  <Scallop color={c.hex} />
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
