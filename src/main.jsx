import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { invitation } from '@/data'
import { applyTheme } from '@/styles/theme'
import { compensarTextoAgrandado } from '@/utils/textScale'
import App from './App'
import '@/styles/global.css'
import '@/components/ui/Polaroid.css'

// El tema se aplica antes del primer render para evitar parpadeos de color.
applyTheme(invitation.theme, invitation.meta)
compensarTextoAgrandado()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
