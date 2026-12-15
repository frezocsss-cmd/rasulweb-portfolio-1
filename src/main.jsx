import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './aqua.css'
import './winter.css'
import App from './App.jsx'
import { PreferencesProvider } from './context/preferences.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PreferencesProvider>
      <App />
    </PreferencesProvider>
  </StrictMode>,
)
