import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import './index.css'
import App from './App.jsx'
import { AuthProvider } from './store/AuthContext.jsx'
import { RolePreviewProvider } from './store/RolePreviewContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <RolePreviewProvider>
          <App />
        </RolePreviewProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)