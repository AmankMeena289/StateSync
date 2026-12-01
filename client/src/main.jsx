import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { startPersistence } from './state/persistence.js'

// Restore the saved work before the first render, so the screen never flashes empty.
startPersistence('local')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
