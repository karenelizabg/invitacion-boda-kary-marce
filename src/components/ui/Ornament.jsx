import Icon from './Icon'
import './Ornament.css'

/** Divisor decorativo: línea – corazón – línea. */
export default function Ornament({ className = '' }) {
  return (
    <div className={`ornament ${className}`} aria-hidden="true">
      <span />
      <Icon name="heart" size={14} />
      <span />
    </div>
  )
}
