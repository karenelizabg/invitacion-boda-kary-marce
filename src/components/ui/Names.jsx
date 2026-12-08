/** Muestra un texto con nombres y pone cada "&" en su propia tipografía (clase .amp). */
export default function Names({ text }) {
  return text.split(/(&)/).map((part, i) =>
    part === '&' ? (
      <span key={i} className="amp">
        &amp;
      </span>
    ) : (
      part
    ),
  )
}
