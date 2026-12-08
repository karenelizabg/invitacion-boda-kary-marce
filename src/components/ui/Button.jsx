import Icon from './Icon'
import './Button.css'

/**
 * Botón/enlace. Si recibe `href` renderiza <a>, si no <button>.
 * variant: 'solid' | 'outline' | 'ghost'
 */
export default function Button({ href, variant = 'solid', icon, children, className = '', ...rest }) {
  const classes = `btn btn--${variant} ${className}`
  const content = (
    <>
      {icon && <Icon name={icon} size={18} />}
      <span>{children}</span>
    </>
  )
  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a
        className={classes}
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {content}
      </a>
    )
  }
  return (
    <button className={classes} type="button" {...rest}>
      {content}
    </button>
  )
}
