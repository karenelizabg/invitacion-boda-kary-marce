import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// La invitación vive en la raíz de un dominio (tudominio.com/3 = 3 pases), así que `base` es '/'.
// Para publicarla en una subcarpeta (p. ej. GitHub Pages) se compila con la variable BASE_PATH:
//   BASE_PATH=/invitacion-boda-kary-marce/ npm run build
// Cada `font-size` se multiplica por `--tz` (1 normalmente; menor que 1 si el navegador agranda el texto por su cuenta,
// ver src/utils/textScale.js). Los `rem` se pasan a px (1rem = 16px, fijo) para no compensarlos dos veces.
// Lo marcado con `!important` tampoco se toca (el `font-size` de <html> debe quedar en 16px fijos: de él salen todos los `rem`).
// Las medidas en `em` y `%` no se tocan: dependen del tamaño del padre, que ya está compensado.
function tamanoDeTextoFijo() {
  return {
    name: 'tamano-de-texto-fijo',
    enforce: 'pre',
    transform(code, id) {
      if (!id.split('?')[0].endsWith('.css')) return null
      const out = code.replace(/(^|[;{\s])font-size:\s*([^;}]+?)\s*(;|})/g, (m, pre, value, end) => {
        const v = value.replace(/\/\*.*?\*\//g, '').trim()
        if (!v || /^(inherit|initial|unset)$/.test(v) || /^[\d.]+(em|%)$/.test(v) || v.includes('var(--tz') || v.includes('!important')) return m
        const px = v.replace(/([\d.]+)rem/g, (_, n) => `${+(parseFloat(n) * 16).toFixed(3)}px`)
        return `${pre}font-size: calc((${px}) * var(--tz, 1))${end}`
      })
      return { code: out, map: null }
    },
  }
}

export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [tamanoDeTextoFijo(), react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
