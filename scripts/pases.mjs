// Después de compilar, crea dist/1.html, dist/2.html… (uno por cada número de `allowedPasses`).
// Son copias de index.html con el número en el texto de la vista previa (WhatsApp lee estas etiquetas sin ejecutar JS),
// así tudominio.com/3 muestra "… · 3". Cloudflare sirve /3 con 3.html. La invitación en sí es la misma.
import { readFileSync, writeFileSync } from 'node:fs'

const data = readFileSync('src/data/index.js', 'utf8')
const lista = data.match(/allowedPasses:\s*\[([^\]]*)\]/)?.[1]
if (!lista) throw new Error('No encontré allowedPasses en src/data/index.js')
const pases = lista.split(',').map((n) => Number(n.trim())).filter(Boolean)

const base = readFileSync('dist/index.html', 'utf8')
const origen = base.match(/<meta property="og:url" content="([^"]*)"/)?.[1]
const textoRe = /(<meta (?:name="description"|property="og:description") content=")([^"]*)(")/g
if (!origen || !textoRe.test(base)) throw new Error('index.html no tiene las etiquetas esperadas')

for (const n of pases) {
  const html = base
    .replace(textoRe, (_, a, texto, c) => `${a}${texto.replace(/\.$/, '')} · ${n}${c}`)
    .replace(`og:url" content="${origen}"`, `og:url" content="${origen.replace(/\/?$/, '/')}${n}"`)
  writeFileSync(`dist/${n}.html`, html)
}
console.log(`Páginas por pase: ${pases.map((n) => `${n}.html`).join(', ')}`)
