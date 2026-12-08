import Icon from './Icon'
import './Photo.css'

/** Imagen con proporción fija. Si no hay `src`, muestra un marco decorativo en su lugar. */
export default function Photo({ src, alt = '', ratio = '4 / 5', className = '', onClick }) {
  const Tag = onClick && src ? 'button' : 'div'
  return (
    <Tag
      className={`photo ${src ? '' : 'photo--empty'} ${className}`}
      style={{ aspectRatio: ratio }}
      {...(Tag === 'button' ? { type: 'button', onClick, 'aria-label': alt || 'Ampliar foto' } : {})}
    >
      {src ? <img src={src} alt={alt} loading="lazy" /> : <Icon name="heart" size={26} strokeWidth={1} />}
    </Tag>
  )
}
