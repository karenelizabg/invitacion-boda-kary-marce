import { Fragment } from 'react'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import './Family.css'

/**
 * Padres y padrinos. Los grupos se definen en `family.groups` del archivo central.
 * Un grupo con `intro` abre un bloque nuevo con esa frase.
 */
export default function Family({ data, title, eyebrow }) {
  const groups = data.family.groups.filter((g) => g.people?.length)
  return (
    <Section id="familia" tone="light" className="family-section">
      {(title || eyebrow) && <SectionHeading eyebrow={eyebrow} title={title} />}
      <div className="family">
        {groups.map((g) => (
          <Fragment key={g.title}>
            {g.intro && (
              <Reveal as="h2" className="family__intro">
                {g.intro}
              </Reveal>
            )}
            <Reveal className="family__group">
              <h3 className="family__title">{g.title}</h3>
              {g.people.map((name) => (
                <p key={name} className="family__person">
                  {name}
                </p>
              ))}
            </Reveal>
          </Fragment>
        ))}
      </div>
    </Section>
  )
}
