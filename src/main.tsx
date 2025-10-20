import React from 'react'
import ReactDOM from 'react-dom/client'
import LecturApp from './LecturApp'
import './style.css'

const root = document.getElementById('root')!
ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <LecturApp />
  </React.StrictMode>
)

// Register service worker for PWA (vite will serve /sw.js from public/ at /sw.js)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(console.error)
  })
}
