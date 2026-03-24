import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Flow from './components/Flow.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Flow/>
  </StrictMode>,
)
