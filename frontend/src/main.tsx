import React from 'react'
import ReactDOM from 'react-dom/client'

import './index.css'  // Tailwind veya normal CSS
import { App } from './components/app/App'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
