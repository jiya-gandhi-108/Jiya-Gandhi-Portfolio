import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { christmasOn } from './christmas/schedule' // CHRISTMAS (temporary)

// We restore scroll positions ourselves (see Portfolio.jsx), so stop the browser fighting it.
if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'

const render = () => ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

// CHRISTMAS (temporary): only loads between the dates in src/christmas/schedule.js
if (christmasOn()) import('./christmas').then((m) => m.start()).catch(() => {}).finally(render)
else render()
