import Reveal from './Reveal'
import Ornament from './Ornament'
import './SectionHeading.css'

export default function SectionHeading({ eyebrow, title, subtitle, ornament = true }) {
  if (!title && !eyebrow) return null
  return (
    <Reveal className="heading">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {title && <h2 className="heading__title script">{title}</h2>}
      {ornament && <Ornament className="heading__ornament" />}
      {subtitle && <p className="heading__subtitle">{subtitle}</p>}
    </Reveal>
  )
}
