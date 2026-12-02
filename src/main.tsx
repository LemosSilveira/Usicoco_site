import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Fontes self-hosted (sem requisição a terceiros) — famílias do design system
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/inter'
import '@fontsource/ibm-plex-mono/500.css'

import App from './App'
import './styles/tokens.css'
import './styles/base.css'

const container = document.getElementById('root')

if (!container) {
  throw new Error('Elemento #root não encontrado em index.html')
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
