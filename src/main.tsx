import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { Toaster } from 'sonner'
import GlobalAuthLoader from '@/auth/components/GlobalAuthLoader'
import { FrappeProvider } from 'frappe-react-sdk'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from '@/auth/context/AuthContext'
import { TooltipProvider } from '@/components/ui/tooltip'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <FrappeProvider url='http://localhost:8000' socketPort='9000'>
        <AuthProvider>
          <TooltipProvider>
            <GlobalAuthLoader />
            <App />
            <Toaster richColors position='top-right' />
          </TooltipProvider>
        </AuthProvider>
      </FrappeProvider>
    </BrowserRouter>
  </StrictMode>
)
