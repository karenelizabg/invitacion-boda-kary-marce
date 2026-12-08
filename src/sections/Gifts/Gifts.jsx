import { useState } from 'react'
import Section from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'
import Button from '@/components/ui/Button'
import Icon from '@/components/ui/Icon'
import './Gifts.css'

// El portapapeles moderno solo existe en https o localhost; si no, se copia con un campo temporal.
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const field = document.createElement('textarea')
    field.value = text
    field.setAttribute('readonly', '')
    field.style.position = 'fixed'
    field.style.opacity = '0'
    document.body.appendChild(field)
    field.select()
    const ok = document.execCommand('copy')
    field.remove()
    return ok
  }
}

/** Dato con botón para copiarlo; el icono cambia a palomita un momento. */
function CopyValue({ label, value }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    if (!(await copyText(value))) return
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button type="button" className="gift__copy" onClick={copy} aria-label={`Copiar ${label}: ${value}`}>
      <span>{value}</span>
      <Icon name={copied ? 'check' : 'copy'} size={16} strokeWidth={1.4} />
      <span className="sr-only" role="status">
        {copied ? 'Copiado' : ''}
      </span>
    </button>
  )
}

/** Tarjeta blanca sobre papel; el botón muestra las opciones.
 *  opciones: { icon, title, description, url?, details?: [{ label, value, copy? }] }
 *  `flowers` es opcional (PNG sin fondo) y va abajo a la derecha. */
export default function Gifts({ title, message, buttonLabel = 'Lista de regalos', flowers, options = [] }) {
  const [showList, setShowList] = useState(false)
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <Section id="regalos" tone="light" className="gifts-section">
      <Reveal className="gifts-card">
        <h2 className="gifts-card__title">{title}</h2>
        {message && <p className="gifts-card__message">{message}</p>}
        {options.length > 0 && (
          <button
            type="button"
            className="gifts-card__button"
            aria-expanded={showList}
            aria-controls="gifts-list"
            onClick={() => setShowList(!showList)}
          >
            {buttonLabel}
          </button>
        )}

        <div id="gifts-list" className="gifts" hidden={!showList}>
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
                          <dd>{d.copy ? <CopyValue label={d.label} value={d.value} /> : d.value}</dd>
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
        </div>

        {flowers && <img className="gifts-card__flowers" src={flowers} alt="" loading="lazy" decoding="async" />}
      </Reveal>
    </Section>
  )
}
