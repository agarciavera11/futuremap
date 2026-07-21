import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function AuthModal({ open, onClose }) {
  const { login, register } = useAuth()
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!open) return null

  const resetForm = () => {
    setName('')
    setEmail('')
    setPassword('')
    setError('')
  }

  const toggleMode = () => {
    setMode(m => m === 'login' ? 'register' : 'login')
    resetForm()
  }

  const handleSubmit = e => {
    e.preventDefault()
    setError('')
    setSubmitting(true)

    setTimeout(() => {
      let result
      if (mode === 'login') {
        result = login(email, password)
      } else {
        if (name.trim().length < 2) {
          setError('El nombre debe tener al menos 2 caracteres')
          setSubmitting(false)
          return
        }
        if (password.length < 6) {
          setError('La contraseña debe tener al menos 6 caracteres')
          setSubmitting(false)
          return
        }
        result = register(name.trim(), email, password)
      }

      setSubmitting(false)
      if (result.error) {
        setError(result.error)
      } else {
        resetForm()
        onClose()
      }
    }, 600)
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <div
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 sm:p-10"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted hover:text-primary transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="text-center mb-8">
          <h2 className="text-2xl font-black text-primary mb-2">
            {mode === 'login' ? 'Iniciar Sesión' : 'Crear Cuenta'}
          </h2>
          <p className="text-muted text-sm">
            {mode === 'login'
              ? 'Accede a tu perfil vocacional y guarda tus resultados.'
              : 'Regístrate para guardar tus resultados y participar en la comunidad.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-bold text-primary mb-1.5">Nombre completo</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Tu nombre"
                className="w-full bg-surface border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-primary placeholder:text-muted outline-none focus:border-primary transition-colors"
                required
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-primary mb-1.5">Correo electrónico</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="tu@correo.com"
              className="w-full bg-surface border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-primary placeholder:text-muted outline-none focus:border-primary transition-colors"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-primary mb-1.5">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder={mode === 'register' ? 'Mínimo 6 caracteres' : 'Tu contraseña'}
              className="w-full bg-surface border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-primary placeholder:text-muted outline-none focus:border-primary transition-colors"
              required
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">{error}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-primary/90 active:scale-[0.98] transition-all duration-150 disabled:opacity-50"
          >
            {submitting ? 'Procesando...' : mode === 'login' ? 'Iniciar Sesión' : 'Crear Cuenta'}
          </button>
        </form>

        <p className="text-center text-sm text-muted mt-6">
          {mode === 'login' ? '¿No tienes cuenta? ' : '¿Ya tienes cuenta? '}
          <button onClick={toggleMode} className="text-accent font-semibold hover:underline">
            {mode === 'login' ? 'Regístrate aquí' : 'Inicia sesión'}
          </button>
        </p>
      </div>
    </div>
  )
}
