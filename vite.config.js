import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// La invitación vive en la raíz de un dominio (tudominio.com/3 = 3 pases), así que `base` es '/'.
// Para publicarla en una subcarpeta (p. ej. GitHub Pages) se compila con la variable BASE_PATH:
//   BASE_PATH=/invitacion-boda-kary-marce/ npm run build
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
