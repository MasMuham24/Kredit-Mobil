import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../src/assets/css/custom.css';
import '../src/assets/css/bootstrap.css';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
