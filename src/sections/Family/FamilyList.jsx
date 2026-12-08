import { Fragment } from 'react'
import Reveal from '@/components/ui/Reveal'
import './Family.css'

/**
 * Lista de padres y padrinos. Los grupos se definen en `family.groups` del archivo central.
 * Un grupo con `intro` abre un bloque nuevo con esa frase.
 */
export default function FamilyList({ groups }) {
  return (
    <div className="family">
      {groups
        .filter((g) => g.people?.length)
        .map((g) => (
          <Fragment key={g.title || g.intro}>
            {g.intro && (
              <Reveal as="h2" className="family__intro">
                {g.intro}
              </Reveal>
            )}
            <Reveal className="family__group">
              {g.title && <h3 className="family__title">{g.title}</h3>}
              {g.people.map((name) => (
                <p key={name} className="family__person">
                  {name}
                </p>
              ))}
            </Reveal>
          </Fragment>
        ))}
    </div>
  )
}
