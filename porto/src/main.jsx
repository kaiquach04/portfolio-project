import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import Intro from './intro.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Intro />
  </StrictMode>,
)

