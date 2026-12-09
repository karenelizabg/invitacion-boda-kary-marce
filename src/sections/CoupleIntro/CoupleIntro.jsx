import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import Photo from '@/components/ui/Photo'
import { SaveDateBlock } from '@/sections/SaveDate/SaveDate'
import { dateParts } from '@/utils/date'
import './CoupleIntro.css'

/** Fecha entre líneas: mes arriba, día grande al centro y, a los lados, día de la semana y año. */
function DateLines({ data }) {
  const d = dateParts(data.event)
  return (
    <Reveal className="datelines">
      <p className="sr-only">{d.long}</p>
      <div className="datelines__grid" aria-hidden="true">
        <span className="datelines__month">{d.monthName}</span>
        <span className="datelines__side datelines__side--left">{d.weekday}</span>
        <span className="datelines__day">{Number(d.day)}</span>
        <span className="datelines__side datelines__side--right">{d.year}</span>
      </div>
    </Reveal>
  )
}

/** Mensaje de bienvenida (con remate en cursiva) + fecha y calendario opcionales + presentación opcional de los novios (fotos). */
export default function CoupleIntro({
  data,
  title,
  eyebrow,
  highlight,
  greeting,
  image,
  flower,
  panelImage,
  showSaveDate = false,
  showHeadingYear = true,
  showBigDate = true,
  showCalendar = true,
  calendarOptions,
  showPhotos = false,
  showDateLines = false,
}) {
  const { welcome, partners } = data.couple
  return (
    <Section id="bienvenida" tone="light" className="intro">
      <div className="intro__panel" style={panelImage ? { backgroundImage: `url(${panelImage})` } : undefined}>
        {(title || eyebrow) && <SectionHeading eyebrow={eyebrow} title={title} />}
        {greeting && (
          <Reveal as="p" className="intro__greeting">
            {/* Primera letra en cursiva grande; el resto en mayúsculas espaciadas */}
            <span className="intro__greeting-initial">{greeting[0]}</span>
            {greeting.slice(1)}
          </Reveal>
        )}
        <Reveal as="p" className="intro__text">
          {welcome}
        </Reveal>
        {highlight && (
          <Reveal as="h2" delay={150} className="intro__highlight">
            {highlight}
          </Reveal>
        )}
        {showDateLines && <DateLines data={data} />}
        {image && (
          <Reveal className="intro__frame">
            <div className="intro__photo polaroid polaroid--cuadrado">
              <Photo src={image} alt={data.couple.displayNames} ratio="1 / 1" />
            </div>
            {flower && <img className="intro__flower" src={flower} alt="" />}
          </Reveal>
        )}
        {showSaveDate && (
          <div className="intro__date save">
            <SaveDateBlock
            data={data}
            showHeadingYear={showHeadingYear}
            showDate={showBigDate}
            showCalendar={showCalendar}
            calendarOptions={calendarOptions}
          />
          </div>
        )}
      </div>
      {showPhotos && (
        <div className="intro__partners">
          {partners.map((p, i) => (
            <Reveal key={p.name} delay={i * 150} className="intro__partner">
              <Photo src={p.photo} alt={p.name} ratio="3 / 4" />
              <h3 className="script">{p.name}</h3>
              {p.fullName && <p className="eyebrow">{p.fullName}</p>}
            </Reveal>
          ))}
        </div>
      )}
    </Section>
  )
}
