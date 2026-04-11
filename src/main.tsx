import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { LanguageProvider } from '@/lib/i18n'
import { ReactLenis } from 'lenis/react'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
        <App />
      </ReactLenis>
    </LanguageProvider>
  </StrictMode>,
)
