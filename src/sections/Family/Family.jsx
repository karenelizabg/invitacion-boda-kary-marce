import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import FamilyList from './FamilyList'

/** Padres y padrinos como sección propia (también pueden ir en la tarjeta del collage: `polaroids.showFamily`). */
export default function Family({ data, title, eyebrow }) {
  return (
    <Section id="familia" tone="light" className="family-section">
      {(title || eyebrow) && <SectionHeading eyebrow={eyebrow} title={title} />}
      <FamilyList groups={data.family.groups} />
    </Section>
  )
}
