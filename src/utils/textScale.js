// Algunos navegadores del celular (p. ej. el de Xiaomi/Redmi, o WebView con "tamaño de letra" grande) agrandan el texto
// por su cuenta y no hacen caso a `text-size-adjust`. Aquí se mide cuánto lo agrandan y se guarda su inverso en la
// variable CSS `--tz`; el plugin de vite.config.js multiplica cada `font-size` por ella, así el texto queda del
// tamaño diseñado. Si el navegador no agranda nada, `--tz` vale 1 y no cambia nada.
export function compensarTextoAgrandado() {
  const sonda = document.createElement('div')
  sonda.setAttribute('aria-hidden', 'true')
  sonda.style.cssText =
    'position:absolute;left:-9999px;top:0;width:300px;visibility:hidden;pointer-events:none;font-family:monospace;font-size:16px;line-height:1.2'
  // Un bloque con bastante texto: es el que los navegadores agrandan; dentro, un tramo de 10 ceros para medir su ancho.
  sonda.innerHTML = '<span id="tz-t" style="white-space:nowrap">0000000000</span> ' + 'texto de prueba '.repeat(40)
  // Referencias que no se agrandan con el texto: 10ch (ancho de 10 ceros) y 1em
  const ch = document.createElement('div')
  ch.style.cssText = 'font-family:monospace;font-size:16px;width:10ch;height:1px'
  const em = document.createElement('div')
  em.style.cssText = 'font-size:100px;width:1em;height:1px'
  sonda.append(ch, em)
  document.body.appendChild(sonda)
  const porTexto = sonda.querySelector('#tz-t').getBoundingClientRect().width / (ch.getBoundingClientRect().width || 1)
  const porEm = em.getBoundingClientRect().width / 100
  const r = Math.max(porTexto, porEm)
  sonda.remove()
  const escala = Number.isFinite(r) && r > 1.05 ? Math.min(r, 3) : 1
  document.documentElement.style.setProperty('--tz', String(1 / escala))
  // Con ?diag en el enlace se muestra lo que se midió (para revisar en un celular con letra grande)
  if (new URLSearchParams(location.search).has('diag')) {
    const d = document.createElement('div')
    d.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:99999;padding:8px;background:#000;color:#0f0;font:12px monospace'
    d.textContent = `texto=${porTexto.toFixed(2)} em=${porEm.toFixed(2)} => escala ${escala.toFixed(2)} | ancho ${innerWidth}px`
    document.body.appendChild(d)
  }
  return escala
}
