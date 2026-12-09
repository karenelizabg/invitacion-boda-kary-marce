import { useState } from 'react'
import Section from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'
import { img } from '@/utils/assets'
import { formatDeadline } from '@/utils/date'
import { whatsappLink } from '@/utils/links'
import './Rsvp.css'

// Pases de cada invitado: vienen en el enlace (?pases=3). Si no, se usa el valor de la configuración.
function getPasses(fallback) {
  const fromLink = Number(new URLSearchParams(window.location.search).get('pases'))
  return Number.isInteger(fromLink) && fromLink >= 1 && fromLink <= 10 ? fromLink : fallback
}

/**
 * Sobre abierto con tarjeta y sello. El botón despliega el formulario dentro de la tarjeta
 * y la confirmación se envía por WhatsApp. Las preguntas se activan en `questions`.
 */
export default function Rsvp({
  data,
  title,
  message,
  deadline,
  passes: defaultPasses = 2,
  countryCode = '52',
  contacts = [],
  questions = {},
}) {
  const passes = getPasses(defaultPasses)
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({
    name: '',
    attending: 'yes',
    attendees: String(passes),
    dietary: '',
    song: '',
    transport: 'no',
    contact: 0,
  })
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  const yes = form.attending === 'yes'
  const q = (key) => questions[key]?.enabled

  const buildMessage = () => {
    const lines = [
      yes
        ? `Hola, soy ${form.name}. ¡Confirmo mi asistencia a la boda de ${data.couple.displayNames}!`
        : `Hola, soy ${form.name}. Lamentablemente no podré asistir a la boda de ${data.couple.displayNames}.`,
    ]
    if (yes && q('attendees')) lines.push(`Asistentes: ${form.attendees}`)
    if (yes && q('dietary') && form.dietary) lines.push(`Restricciones alimenticias: ${form.dietary}`)
    if (yes && q('song') && form.song) lines.push(`Canción para bailar: ${form.song}`)
    if (yes && q('transport')) lines.push(`Transporte: ${form.transport === 'yes' ? 'sí' : 'no'}`)
    return lines.join('\n')
  }

  const contact = contacts[form.contact] ?? contacts[0]
  const href = contact && form.name.trim() ? whatsappLink(contact.number, countryCode, buildMessage()) : undefined

  return (
    <Section id="confirmacion" tone="light" className={`rsvp-section${open ? ' rsvp-section--open' : ''}`}>
      <h2 className="sr-only">{title}</h2>
      <Reveal className="rsvp__stage">
        <img className="rsvp__envelope" src={img('rsvp-sobre.png')} alt="" />
        <img className="rsvp__flowers" src={img('rsvp-flores.png')} alt="" />

        <div className="rsvp__card" style={{ backgroundImage: `url(${img('rsvp-tarjeta.png')})` }}>
          <p className="rsvp__lead">
            Hemos reservado
            <strong>
              {passes} {passes === 1 ? 'PASE' : 'PASES'}
            </strong>
            {message}
          </p>
          {deadline && (
            <p className="rsvp__deadline">Confirma antes del {formatDeadline(deadline, data.event.locale)}</p>
          )}

          {!open ? (
            <button type="button" className="rsvp__button" onClick={() => setOpen(true)}>
              Confirma tu asistencia
            </button>
          ) : (
            <form className="rsvp__form" onSubmit={(e) => e.preventDefault()}>
              <label className="rsvp__field">
                <span>Tu nombre</span>
                <input type="text" value={form.name} onChange={set('name')} autoComplete="name" autoFocus />
              </label>

              <fieldset className="rsvp__choice">
                <legend className="sr-only">¿Asistirás?</legend>
                <label>
                  <input type="radio" name="attending" value="yes" checked={yes} onChange={set('attending')} />
                  Sí asistiré
                </label>
                <label>
                  <input type="radio" name="attending" value="no" checked={!yes} onChange={set('attending')} />
                  No podré
                </label>
              </fieldset>

              {yes && q('attendees') && (
                <label className="rsvp__field">
                  <span>{questions.attendees.label}</span>
                  <select value={form.attendees} onChange={set('attendees')}>
                    {Array.from({ length: passes }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              {yes && q('dietary') && (
                <label className="rsvp__field">
                  <span>{questions.dietary.label}</span>
                  <input type="text" value={form.dietary} onChange={set('dietary')} />
                </label>
              )}
              {yes && q('song') && (
                <label className="rsvp__field">
                  <span>{questions.song.label}</span>
                  <input type="text" value={form.song} onChange={set('song')} />
                </label>
              )}
              {yes && q('transport') && (
                <label className="rsvp__field">
                  <span>{questions.transport.label}</span>
                  <select value={form.transport} onChange={set('transport')}>
                    <option value="no">No</option>
                    <option value="yes">Sí</option>
                  </select>
                </label>
              )}
              {contacts.length > 1 && (
                <label className="rsvp__field">
                  <span>Enviar a</span>
                  <select
                    value={form.contact}
                    onChange={(e) => setForm((f) => ({ ...f, contact: Number(e.target.value) }))}
                  >
                    {contacts.map((c, i) => (
                      <option key={c.label} value={i}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <a
                className={`rsvp__button${href ? '' : ' is-disabled'}`}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={!href}
              >
                Enviar por WhatsApp
              </a>
              {!form.name.trim() && <p className="rsvp__hint">Escribe tu nombre para continuar.</p>}
              <button type="button" className="rsvp__cancel" onClick={() => setOpen(false)}>
                Cancelar
              </button>
            </form>
          )}
        </div>

        <img className="rsvp__seal" src={img('rsvp-sello.webp')} alt="" />
      </Reveal>
    </Section>
  )
}

