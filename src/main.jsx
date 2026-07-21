import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { BookmarksProvider } from './context/BookmarksContext'
import { PremiumProvider } from './context/PremiumContext'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <BookmarksProvider>
          <PremiumProvider>
            <App />
          </PremiumProvider>
        </BookmarksProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
