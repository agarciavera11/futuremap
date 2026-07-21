import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import AuthModal from './AuthModal'

const navLinks = [
  { label: 'Inicio',          to: '/' },
  { label: 'Test Vocacional', to: '/test' },
  { label: 'Carreras',        to: '/carreras' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const { pathname } = useLocation()
  const { user, logout } = useAuth()

  const isActive = to => to === '/' ? pathname === '/' : pathname.startsWith(to.split('#')[0]) && to !== '/'

  return (
    <>
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link to="/" className="text-primary font-black text-base tracking-[0.18em] uppercase select-none">
              Future Map
            </Link>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map(link => (
                <Link
                  key={link.label}
                  to={link.to}
                  className={`text-sm font-medium transition-colors duration-150 ${
                    isActive(link.to)
                      ? 'text-primary border-b-2 border-primary pb-0.5'
                      : 'text-muted hover:text-primary'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop actions */}
            <div className="hidden md:flex items-center gap-2">
              {user ? (
                <div className="flex items-center gap-3">
                  <Link
                    to="/dashboard"
                    className="flex items-center gap-2 bg-surface rounded-xl px-3 py-1.5 hover:bg-surface-2 transition-colors duration-150"
                  >
                    <div className="w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">
                      {user.avatar}
                    </div>
                    <span className="text-sm font-medium text-primary">{user.name.split(' ')[0]}</span>
                  </Link>
                  <button
                    onClick={logout}
                    className="text-sm font-medium text-muted hover:text-primary px-3 py-2 rounded-xl hover:bg-surface transition-colors duration-150"
                  >
                    Salir
                  </button>
                </div>
              ) : (
                <>
                  <button
                    onClick={() => setAuthOpen(true)}
                    className="flex items-center gap-1.5 text-sm font-medium text-primary px-3 py-2 rounded-xl hover:bg-surface transition-colors duration-150"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
                      <polyline points="10 17 15 12 10 7"/>
                      <line x1="15" y1="12" x2="3" y2="12"/>
                    </svg>
                    Iniciar Sesión
                  </button>
                  <Link to="/test" className="bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-primary/90 active:scale-95 transition-all duration-150 shadow-sm">
                    Comienza
                  </Link>
                </>
              )}
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden text-primary p-2 rounded-lg hover:bg-surface transition-colors"
              onClick={() => setOpen(!open)}
              aria-label="Abrir menú"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {open
                  ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
                  : <><line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="17" x2="21" y2="17"/></>
                }
              </svg>
            </button>
          </div>

          {/* Mobile drawer */}
          {open && (
            <div className="md:hidden py-4 border-t border-gray-100 space-y-1">
              {navLinks.map(link => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="block px-3 py-2.5 text-sm font-medium text-primary rounded-xl hover:bg-surface transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 flex flex-col gap-2">
                {user ? (
                  <>
                    <Link
                      to="/dashboard"
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2 px-3 py-2.5 bg-surface rounded-xl hover:bg-surface-2 transition-colors"
                    >
                      <div className="w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">
                        {user.avatar}
                      </div>
                      <span className="text-sm font-medium text-primary">{user.name}</span>
                    </Link>
                    <button
                      onClick={() => { logout(); setOpen(false) }}
                      className="text-primary text-sm font-semibold py-2.5 rounded-xl border border-gray-200 hover:bg-surface transition-colors"
                    >
                      Cerrar Sesión
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => { setAuthOpen(true); setOpen(false) }}
                      className="text-primary text-sm font-semibold py-2.5 rounded-xl border border-gray-200 hover:bg-surface transition-colors"
                    >
                      Iniciar Sesión
                    </button>
                    <Link to="/test" onClick={() => setOpen(false)} className="bg-primary text-white text-sm font-semibold py-2.5 rounded-xl hover:bg-primary/90 transition-colors text-center">
                      Comienza
                    </Link>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  )
}
