import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import Photo from '@/components/ui/Photo'
import { SaveDateBlock } from '@/sections/SaveDate/SaveDate'
import './CoupleIntro.css'

/** Mensaje de bienvenida (con remate en cursiva) + fecha y calendario opcionales + presentación opcional de los novios (fotos). */
export default function CoupleIntro({
  data,
  title,
  eyebrow,
  highlight,
  greeting,
  image,
  panelImage,
  showSaveDate = false,
  showHeadingYear = true,
  showBigDate = true,
  showCalendar = true,
  calendarOptions,
  showPhotos = false,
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
        {image && (
          <Reveal className="intro__photo polaroid polaroid--cuadrado">
            <Photo src={image} alt={data.couple.displayNames} ratio="1 / 1" />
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
