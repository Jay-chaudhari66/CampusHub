import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import Lenis from 'lenis'

import './index.css'
import App from './App.jsx'
import { AuthProvider } from './store/AuthContext.jsx'
import { RolePreviewProvider } from './store/RolePreviewContext.jsx'

function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      smoothWheel: true,
      syncTouch: false,
    })

    return () => {
      lenis.destroy()
    }
  }, [])

  return null
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <SmoothScroll />

      <AuthProvider>
        <RolePreviewProvider>
          <App />
        </RolePreviewProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)