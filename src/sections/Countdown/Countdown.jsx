import { useMemo } from 'react'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import MonthCalendar from '@/components/MonthCalendar/MonthCalendar'
import { useCountdown } from '@/hooks/useCountdown'
import { toEventDate } from '@/utils/date'
import './Countdown.css'

const UNITS = [
  ['days', 'Días'],
  ['hours', 'Horas'],
  ['minutes', 'Min'],
  ['seconds', 'Seg'],
]

export default function Countdown({
  data,
  title,
  eyebrow,
  image,
  showCalendar = true,
  finishedMessage,
}) {
  // Cuenta regresiva hacia la hora de la ceremonia.
  const target = useMemo(() => toEventDate(data.event, data.venues.ceremony.time), [data])
  const time = useCountdown(target)

  return (
    <Section id="cuenta-regresiva" tone="dark" className="countdown">
      {image && <div className="countdown__bg" style={{ backgroundImage: `url(${image})` }} aria-hidden="true" />}
      <SectionHeading eyebrow={eyebrow} title={title} ornament={false} />
      {time.finished && finishedMessage ? (
        <p className="countdown__done script">{finishedMessage}</p>
      ) : (
        <Reveal className="countdown__grid" role="timer" aria-label="Cuenta regresiva">
          {UNITS.map(([key, label]) => (
            <div key={key} className="countdown__unit">
              <span className="countdown__value">{String(time[key]).padStart(2, '0')}</span>
              <span className="countdown__label">{label}</span>
            </div>
          ))}
        </Reveal>
      )}
      {showCalendar && (
        <Reveal className="countdown__calendar">
          <MonthCalendar event={data.event} />
        </Reveal>
      )}
    </Section>
  )
}
