import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import './styles/motion.css'
import App from './App.tsx'

// The build ships rendered content; mount interactive UI with the saved language.
document.documentElement.classList.add('app-ready')
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
