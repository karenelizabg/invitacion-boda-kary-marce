// Traduce `theme` y `meta` de src/data/index.js a variables CSS y metadatos del documento.

const kebab = (s) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)

export function applyTheme(theme, meta) {
  const root = document.documentElement

  Object.entries(theme.colors).forEach(([key, value]) => root.style.setProperty(`--c-${kebab(key)}`, value))
  // La fuente de números va primero en cada familia: como solo trae dígitos, el resto cae en la siguiente.
  Object.entries(theme.fonts).forEach(([key, value]) => {
    const stack = theme.numbers ? `${theme.numbers.family}, ${value}` : value
    root.style.setProperty(`--f-${kebab(key)}`, stack)
  })
  Object.entries(theme.details).forEach(([key, value]) => root.style.setProperty(`--${kebab(key)}`, value))

  if (!document.querySelector('link[data-theme-fonts]')) {
    ;[theme.googleFonts, theme.numbers?.url].filter(Boolean).forEach((href) => {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = href
      link.dataset.themeFonts = ''
      document.head.appendChild(link)
    })
  }

  if (meta) {
    document.title = meta.title
    root.lang = meta.lang
    const setMeta = (name, content) => {
      let el = document.querySelector(`meta[name="${name}"]`)
      if (!el) {
        el = document.createElement('meta')
        el.name = name
        document.head.appendChild(el)
      }
      el.content = content
    }
    setMeta('description', meta.description)
    setMeta('theme-color', theme.colors.bg)
  }
}
