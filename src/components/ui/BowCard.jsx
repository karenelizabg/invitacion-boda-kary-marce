import { img } from '@/utils/assets'
import './BowCard.css'

/**
 * Diseño guardado (hoy sin usar): tarjeta con moño y sello sobre una tarjeta café.
 * El contenido va como hijos. `straight` endereza las dos tarjetas.
 */
export default function BowCard({ children, straight = false }) {
  return (
    <div className={`bow-card${straight ? ' bow-card--straight' : ''}`}>
      <div className="bow-card__paper" style={{ backgroundImage: `url(${img('rsvp-tarjeta.png')})` }}>
        <img className="bow-card__bow" src={img('rsvp-mono.webp')} alt="" />
        {children}
      </div>
    </div>
  )
}
