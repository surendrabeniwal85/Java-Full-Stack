import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App, {Naman} from './App.jsx'
// import {Naman} from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <>
      <App />
      <Naman />
    </>
  </StrictMode>,
)
