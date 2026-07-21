import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

const STORAGE_KEY = 'fm_user'
const USERS_KEY = 'fm_users'

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || []
  } catch { return [] }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) setUser(JSON.parse(stored))
    } catch { /* ignore */ }
    setLoading(false)
  }, [])

  const login = (email, password) => {
    const users = getUsers()
    const found = users.find(u => u.email === email && u.password === password)
    if (!found) return { error: 'Correo o contraseña incorrectos' }
    const { password: _, ...safe } = found
    setUser(safe)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(safe))
    return { success: true }
  }

  const register = (name, email, password) => {
    const users = getUsers()
    if (users.some(u => u.email === email)) {
      return { error: 'Este correo ya está registrado' }
    }
    const newUser = {
      id: Date.now().toString(36),
      name,
      email,
      password,
      avatar: name.trim().charAt(0).toUpperCase(),
      createdAt: new Date().toISOString(),
    }
    users.push(newUser)
    saveUsers(users)
    const { password: _, ...safe } = newUser
    setUser(safe)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(safe))
    return { success: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return ctx
}
