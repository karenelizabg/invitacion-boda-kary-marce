# Invitación digital de boda (React + Vite)

Base reutilizable. **Cada invitación nueva se personaliza editando `src/data/index.js`.**

## Empezar

```bash
npm install
npm run dev      # desarrollo
npm run build    # producción (carpeta dist/)
```

## Qué se cambia dónde

| Quiero cambiar…                                            | Dónde                                     |
| ---------------------------------------------------------- | ----------------------------------------- |
| Novios, mensaje de bienvenida, fecha, lugares, Google Maps | `src/data/index.js`                       |
| Padres y padrinos                                          | `family.groups`                           |
| Colores, tipografías, radio de esquinas                    | `theme`                                   |
| Música                                                     | `music` + archivo en `public/audio/`      |
| Fotos                                                      | `public/images/` + `img('archivo.jpg')`   |
| Activar / desactivar / reordenar secciones                 | arreglo `sections` (cambia `enabled`/orden) |
| RSVP (WhatsApp, fecha límite, preguntas, pases permitidos) | sección `rsvp`                            |
| Sobre de apertura                                          | `envelope.enabled` (la fecha sale de `event.date`) |
| Título/descripción/imagen al compartir el enlace (WhatsApp) | `index.html` (etiquetas `og:`) + `public/images/og-image.jpg`; mantener igual que `meta` |

Los campos marcados `PENDIENTE` / `PROVISIONAL` en `src/data/index.js` faltan o son textos de arranque.

## Estructura

```
src/
├─ data/         index.js → toda la configuración de la boda
├─ styles/       global.css (base) + theme.js (config → variables CSS)
├─ components/   piezas reutilizables (ui/, Envelope, MusicPlayer, MonthCalendar, Lightbox)
├─ sections/     una carpeta por sección + index.js (registro type → componente)
├─ hooks/        useCountdown, useInView, useAudio
├─ utils/        fechas, enlaces (Maps/WhatsApp), rutas de assets
└─ assets/       (reservado) recursos importados desde código
public/          images/ y audio/ (se referencian desde la configuración)
recursos-sin-usar/  originales en alta resolución de fotos optimizadas (no se publican)
```

## Agregar una sección nueva

1. Crea `src/sections/MiSeccion/MiSeccion.jsx` + `.css` (recibe `data` y las `props` de su entrada).
2. Regístrala en `src/sections/index.js`.
3. Agrégala al arreglo `sections` de `src/data/index.js`.

## Reutilizar para otra boda

Copia el proyecto, edita `src/data/index.js`, reemplaza `public/images` y `public/audio`. No hace falta tocar componentes.

## Pases por invitado

El número de pases va en la ruta del enlace: `tudominio.com/3` = 3 pases. Permitidos: 1, 2, 3, 4, 5, 6 y 9
(`rsvp.allowedPasses` en `src/data/index.js`). Sin número, o con uno no permitido, se usan los de `rsvp.passes`.
También funciona el formato anterior `?pases=3`.

## Publicar en Cloudflare Pages

1. Cloudflare → Workers & Pages → Create → Pages → Connect to Git → repositorio de la invitación.
2. Build command: `npm run build` · Output directory: `dist` · variable `NODE_VERSION` = `20`.
3. Custom domains → agregar el dominio.
4. No agregar un `404.html`: sin él, Cloudflare entrega `index.html` en cualquier ruta (`/3`, `/9`…), que es lo que hace funcionar los pases.
5. `og:url` y `og:image` de `index.html` ya apuntan a https://bodakarymarce.online/ (cambiarlos si cambia el dominio).

`base` de Vite es `/` (raíz del dominio). Para una subcarpeta (GitHub Pages): `BASE_PATH=/nombre-repo/ npm run build`
(el workflow de GitHub ya lo hace; allí las rutas `/3` no existen, solo `?pases=3`).
