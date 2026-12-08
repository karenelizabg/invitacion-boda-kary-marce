import { useState } from 'react'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import Button from '@/components/ui/Button'
import { formatDeadline } from '@/utils/date'
import { whatsappLink } from '@/utils/links'
import './Rsvp.css'

/**
 * Confirmación por WhatsApp: el invitado llena el formulario y se abre un mensaje ya redactado
 * hacia el contacto elegido. Las preguntas se activan en `questions` (archivo central).
 */
export default function Rsvp({
  data,
  title,
  eyebrow,
  message,
  deadline,
  countryCode = '52',
  contacts = [],
  questions = {},
}) {
  const [form, setForm] = useState({
    name: '',
    attending: 'yes',
    attendees: '1',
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
    <Section id="confirmacion" tone="light">
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        subtitle={[message, deadline && `Por favor confirma antes del ${formatDeadline(deadline, data.event.locale)}.`]
          .filter(Boolean)
          .join(' ')}
      />
      <Reveal as="form" className="rsvp" onSubmit={(e) => e.preventDefault()}>
        <label className="field">
          <span>Nombre completo</span>
          <input type="text" value={form.name} onChange={set('name')} autoComplete="name" required />
        </label>

        <fieldset className="field field--choice">
          <legend className="sr-only">¿Asistirás?</legend>
          <label>
            <input type="radio" name="attending" value="yes" checked={yes} onChange={set('attending')} />
            <span>Sí asistiré</span>
          </label>
          <label>
            <input type="radio" name="attending" value="no" checked={!yes} onChange={set('attending')} />
            <span>No podré asistir</span>
          </label>
        </fieldset>

        {yes && q('attendees') && (
          <label className="field">
            <span>{questions.attendees.label}</span>
            <select value={form.attendees} onChange={set('attendees')}>
              {Array.from({ length: questions.attendees.max ?? 6 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
        )}
        {yes && q('dietary') && (
          <label className="field">
            <span>{questions.dietary.label}</span>
            <input type="text" value={form.dietary} onChange={set('dietary')} />
          </label>
        )}
        {yes && q('song') && (
          <label className="field">
            <span>{questions.song.label}</span>
            <input type="text" value={form.song} onChange={set('song')} />
          </label>
        )}
        {yes && q('transport') && (
          <label className="field">
            <span>{questions.transport.label}</span>
            <select value={form.transport} onChange={set('transport')}>
              <option value="no">No</option>
              <option value="yes">Sí</option>
            </select>
          </label>
        )}

        {contacts.length > 1 && (
          <label className="field">
            <span>Enviar confirmación a</span>
            <select value={form.contact} onChange={(e) => setForm((f) => ({ ...f, contact: Number(e.target.value) }))}>
              {contacts.map((c, i) => (
                <option key={c.label} value={i}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>
        )}

        <Button href={href} icon="whatsapp" aria-disabled={!href} className={href ? '' : 'is-disabled'}>
          Confirmar por WhatsApp
        </Button>
        {!form.name.trim() && <p className="rsvp__hint">Escribe tu nombre para continuar.</p>}
      </Reveal>
    </Section>
  )
}
