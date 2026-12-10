/**
 * ============================================================================
 *  CONFIGURACIÓN CENTRAL DE LA INVITACIÓN
 * ============================================================================
 *  Para crear una invitación nueva basta con editar ESTE archivo
 *  (y colocar fotos en /public/images y música en /public/audio).
 *
 *  Orden del archivo:
 *    1. meta        → título y descripción de la página
 *    2. couple      → novios, mensaje de bienvenida
 *    3. event       → fecha, zona horaria, idioma
 *    4. venues      → ceremonia y recepción (hora, lugar, Google Maps)
 *    5. family      → padres y padrinos
 *    6. music       → música de fondo
 *    7. theme       → colores, tipografías y detalles visuales
 *    8. envelope    → sobre de apertura
 *    9. sections    → qué secciones se muestran y en qué orden (+ sus textos)
 *
 *  Los textos marcados con "PROVISIONAL" son de arranque: reemplázalos por los definitivos.
 *  Los datos marcados con "PENDIENTE" aún no se tienen del formulario del cliente.
 * ============================================================================
 */
import { img, audio } from '@/utils/assets'

export const invitation = {
  /* 1 ─ META ─────────────────────────────────────────────────────────────── */
  meta: {
    lang: 'es-MX',
    title: 'Kary & Marce · Nuestra boda',
    description: 'Estás invitado a la boda de Kary & Marce.', // PROVISIONAL
  },

  /* 2 ─ NOVIOS ───────────────────────────────────────────────────────────── */
  couple: {
    displayNames: 'Kary & Marce',
    separator: '&',
    monogram: 'K & M', // se muestra en el sello del sobre
    partners: [
      { name: 'Kary', fullName: '', photo: img('') }, // PENDIENTE: nombre completo y foto
      { name: 'Marce', fullName: '', photo: img('') },
    ],
    welcome:
      'Un amor que ha crecido con los años y un sueño que hoy se hace realidad. Con la bendición de Dios, hemos decidido unir nuestras vidas para siempre.\nNos llena de alegría compartir este momento tan especial con ustedes.',
  },

  /* 3 ─ EVENTO ───────────────────────────────────────────────────────────── */
  event: {
    date: '2027-04-10', // AAAA-MM-DD
    utcOffset: '-06:00', // CDMX / Jalisco
    locale: 'es-MX',
    weekStartsOn: 0, // 0 = domingo, 1 = lunes (para el calendario)
  },

  /* 4 ─ LUGARES ──────────────────────────────────────────────────────────── */
  // Si `mapsUrl` está vacío, el botón abre una búsqueda en Google Maps con nombre + dirección.
  venues: {
    ceremony: {
      label: 'Ceremonia',
      icon: 'church',
      time: '17:00',
      name: 'Catedral de la Santísima Trinidad de Autlán',
      photo: img('lugar-ceremonia.jpg'),
      address: 'Calle Hidalgo 74, Autlán',
      mapsUrl: 'https://maps.app.goo.gl/GLXehfrXszRTX9wL6',
    },
    reception: {
      label: 'Recepción',
      icon: 'glass',
      time: '19:00',
      name: 'Rancho El Volado',
      photo: img('lugar-recepcion.jpg'),
      address: 'Revolución 555, Autlán',
      mapsUrl: 'https://maps.app.goo.gl/MP4Ck366GNS2GQg59',
    },
  },

  /* 5 ─ FAMILIA ──────────────────────────────────────────────────────────── */
  // Cada grupo es un bloque. Agrega, quita o reordena libremente.
  family: {
    groups: [
      { intro: 'Con el amor de nuestras familias', title: 'Padres de la novia', people: ['Manuel González Vargas', 'María Luisa Santana Robles'] },
      { title: 'Padres del novio', people: ['José Antonio Torres Padilla', 'Isabel Salazar Alvalos'] },
      { intro: 'Y nuestros padrinos de velación', people: ['Julio Antonio Sevilla Hernández', 'María Guadalupe Santana Robles'] },
    ],
  },

  /* 6 ─ MÚSICA ───────────────────────────────────────────────────────────── */
  music: {
    enabled: true, // poner false para quitar la canción
    src: audio('turning-page.mp3'),
    startAt: 0, // segundo en el que empieza (y al que regresa cuando termina)
    title: 'Turning Page',
    artist: 'Sleeping At Last',
    volume: 0.5,
  },

  /* 7 ─ TEMA ─────────────────────────────────────────────────────────────── */
  theme: {
    // Paleta: arena y azul.
    // Paleta única de la invitación: los fondos son de la misma familia cálida (no tienen que ser iguales).
    colors: {
      ivory: '#F5F0E5', // fondo principal (marfil cálido)
      beige: '#EAE1D1', // fondo secundario
      brown: '#634331', // café principal
      brownSoft: '#92715D', // café secundario
      gold: '#B99A61', // dorado
      ink: '#594536', // texto oscuro
      // Roles que usan los componentes, apuntando a la paleta de arriba
      bg: '#F5F0E5', // fondo de las secciones
      bgAlt: '#EAE1D1', // fondo alterno
      surface: '#FAF6EE', // tarjetas
      text: '#594536',
      muted: '#92715D',
      primary: '#634331', // secciones oscuras y botones
      onPrimary: '#F5F0E5',
      secondary: '#B99A61', // títulos pequeños sobre secciones oscuras
      accent: '#B99A61', // detalles dorados
      line: 'rgba(89, 69, 54, 0.16)',
    },
    fonts: {
      script: '"Pinyon Script", cursive', // nombres, letra cursiva
      names: '"Pinyon Script", cursive', // nombres de la pareja
      amp: '"Parisienne", cursive', // solo el "&" entre los nombres // nombres de la pareja
      message: '"Lora", Georgia, serif', // mensaje de bienvenida
      highlight: '"Great Vibes", cursive', // "Nuestra Boda"
      closing: '"Tangerine", cursive', // mensaje de despedida
      venue: '"Forum", serif', // ubicaciones
      display: '"Cormorant Garamond", Georgia, serif', // títulos y números grandes
      body: '"Jost", system-ui, sans-serif', // texto
    },
    // Todos los números de la invitación van en Cardo. Se descarga solo con dígitos y ":",
    // así que las letras siguen usando la tipografía de cada texto.
    numbers: {
      family: '"Cardo"',
      url: 'https://fonts.googleapis.com/css2?family=Cardo:ital,wght@0,400;0,700;1,400&text=0123456789%3A&display=swap',
    },
    googleFonts:
      'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@300;400;500&family=Pinyon+Script&family=Parisienne&family=Lora:wght@400;700&family=Great+Vibes&family=Forum&family=Nothing+You+Could+Do&family=Tangerine:wght@400;700&display=swap',
    details: {
      radius: '2px', // esquinas de tarjetas y botones
    },
  },

  /* 8 ─ SOBRE ────────────────────────────────────────────────────────────── */
  envelope: {
    enabled: true, // poner false para quitar el sobre
    // La fecha de arriba del sobre sale de `event.date`. Para escribir otro texto: date: '10 · 04 · 2027'
    hint: 'Haz click para abrir', // texto debajo del sobre
    caption: '', // texto opcional arriba de los nombres en la tarjeta (antes: 'Nuestra boda')
    photo: img('foto-sobre.jpg'), // foto de la pareja (polaroid) que sale del sobre
  },

  /* 9 ─ SECCIONES ────────────────────────────────────────────────────────── */
  // El orden de este arreglo es el orden de la invitación.
  // `enabled: false` oculta una sección. `type` elige el componente (ver src/sections/index.js).
  sections: [
    { type: 'hero', enabled: true, props: { eyebrow: 'Nos casamos', image: img('hero.jpg'), imageShiftX: 20, showDate: true, showGuide: false } },

    {
      type: 'couple',
      enabled: true,
      props: {
        greeting: 'Queridos familiares\ny amigos', // \n marca el salto de línea
        showDateLines: true, // fecha entre líneas, antes de la foto
        image: img('bienvenida.jpg'),
        flower: img('alcatraz.webp'), // flores en la esquina de la foto; '' para quitarlas
        showSaveDate: false, // el calendario ahora es su propia sección (calendar)
        showHeadingYear: true,
        showBigDate: false, // fecha grande quitada; poner true para mostrarla
        showCalendar: true, // calendario nuevo; poner false para ocultarlo
      },
    },

    { type: 'calendar', enabled: true, props: { buttonLabel: 'Agregar al calendario' } }, // franja café con el calendario

    { type: 'saveDate', enabled: false, props: { showHeadingYear: false } }, // ahora va dentro de la bienvenida (showSaveDate)

    { type: 'photo', enabled: true, props: { image: img('foto-banner.jpg'), ratio: '2 / 3' } },

    { type: 'family', enabled: false, props: {} }, // ahora van en la tarjeta del collage (showFamily)

    {
      type: 'polaroids',
      enabled: true,
      props: { showFamily: true, images: [{ src: img('polaroid-1.jpg') }, { src: img('polaroid-2.jpg') }] },
    },

    {
      type: 'countdown',
      enabled: true,
      props: {
        title: 'Falta muy poco',
        showCalendar: false,
        finishedMessage: '¡Hoy es el gran día!',
        image: img('foto-40.jpg'), // foto de fondo
      },
    },

    { type: 'itinerary', enabled: false, props: { title: 'Itinerario', items: [] } }, // quitado; poner true para mostrarlo // items extra: { time, title, description, icon }

    {
      type: 'locations',
      enabled: true,
      props: {
        eyebrow: 'Itinerario',
        title: 'Nuestro gran día',
        buttonLabel: 'Cómo llegar',
      },
    },

    {
      type: 'gallery',
      enabled: true,
      props: {
        title: '', // sin título
        placeholders: 6, // cuántos marcos mostrar mientras no hay fotos
        images: [
          { src: img('galeria-05.jpg'), alt: 'Kary y Marce', wide: true }, // horizontal, ocupa las dos columnas
          { src: img('galeria-01.jpg'), alt: 'Kary y Marce' },
          { src: img('galeria-02.jpg'), alt: 'Kary y Marce' },
          { src: img('galeria-33.jpg'), alt: 'Kary y Marce', wide: true },
        ],
      },
    },

    {
      type: 'dressCode',
      enabled: true,
      props: {
        title: 'Dress code',
        colorsLabel: '', // sin texto sobre las muestras; para mostrarlo poner ej. 'Colores reservados'
        code: '', // quitado; poner ej. 'Formal' para mostrarlo
        note: 'Los siguientes colores están reservados para la novia y sus damas. ¡Muchas gracias!',
        avoidColors: [
          { name: 'Azul neblina', hex: '#B9C6D6' }, // hex aproximado: ajustar al tono real
          { name: 'Blanco', hex: '#FFFFFF' },
        ],
      },
    },

    { type: 'photo', enabled: false, props: { image: img('foto-40.jpg'), ratio: '2 / 3' } }, // quitada; poner true para mostrarla

    // foto grande en polaroid horizontal; cambiar `image` para usar otra
    { type: 'photoPolaroid', enabled: true, props: { image: img('foto-polaroid-113.jpg'), alt: 'Kary y Marce' } },

    {
      type: 'rsvp',
      enabled: true,
      props: {
        title: 'Confirma tu asistencia',
        message: 'especialmente para ti. ¡Nos encantará compartir este día contigo!',
        passes: 2, // pases cuando el enlace no trae número (tudominio.com/ a secas)
        allowedPasses: [1, 2, 3, 4, 5, 6, 9], // por invitado se manda el enlace con su número: tudominio.com/3
        deadline: '', // sin fecha límite; para mostrarla poner ej. '2027-03-01'
        countryCode: '52',
        // PENDIENTE: confirmar a quién pertenece cada número.
        contacts: [
          { label: 'Kary', number: '3173831808' },
          { label: 'Marce', number: '3171047139' },
        ],
        questions: {
          attendees: { enabled: true, max: 6, label: 'Número de asistentes' },
          dietary: { enabled: false, label: 'Restricciones alimenticias' },
          song: { enabled: false, label: 'Canción para bailar' },
          transport: { enabled: false, label: '¿Necesitas transporte?' },
        },
      },
    },

    {
      type: 'gifts',
      enabled: true,
      props: {
        title: 'Regalos',
        message: 'Su compañía es lo más importante. Si desean hacernos un obsequio, lo recibiremos con mucho cariño.',
        buttonLabel: 'Lista de regalos',
        flowers: '', // PENDIENTE: PNG sin fondo, ej. img('flores-regalos.png')
        options: [
          { icon: 'gift', title: 'Amazon', description: '', url: 'https://www.amazon.com.mx/wedding/share/BodaMarceYKary' },
          {
            icon: 'bank',
            title: 'Transferencia bancaria',
            description: '',
            details: [
              { label: 'Banco', value: 'BBVA' },
              { label: 'CLABE', value: '012333029743513396', copy: true },
              { label: 'Nombre', value: 'Karina Lizbeth Gonzalez Santana', copy: true },
            ],
          },
          {
            icon: 'envelope',
            title: 'El día de la boda',
            description: 'También podrás participar en la lluvia de sobres y el baile del billete durante la celebración.',
          },
        ],
      },
    },

    {
      type: 'closing',
      enabled: true,
      props: {
        message: 'El amor es una bendición de Dios, y compartirlo\ncon ustedes hace este día aún más especial.', // \n = salto de línea
        highlight: '¡Gracias por acompañarnos!', // renglón aparte debajo del mensaje, en negritas
        photo: img('despedida.jpg'),
      },
    },
  ],
}
