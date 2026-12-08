import './Section.css'

/** Contenedor estándar de sección. tone: 'light' | 'alt' | 'dark' */
export default function Section({ id, tone = 'light', className = '', children }) {
  return (
    <section id={id} className={`section section--${tone} ${className}`}>
      <div className="container">{children}</div>
    </section>
  )
}
