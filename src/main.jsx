import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react'
import App from './App.jsx'


import "antd/dist/antd.css";


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)