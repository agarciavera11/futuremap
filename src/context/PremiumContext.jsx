import { createContext, useContext, useState, useCallback } from 'react'
import { useAuth } from './AuthContext'

const PremiumContext = createContext(null)
const PREMIUM_USERS_KEY = 'fm_premium_users'

function getPremiumUserIds() {
  try {
    const stored = JSON.parse(localStorage.getItem(PREMIUM_USERS_KEY))
    return Array.isArray(stored) ? stored : []
  } catch { return [] }
}

export function PremiumProvider({ children }) {
  const { user } = useAuth()
  const [premiumUserIds, setPremiumUserIds] = useState(getPremiumUserIds)
  const isPremium = Boolean(user && premiumUserIds.includes(user.id))

  const activatePremium = useCallback(() => {
    if (!user) return false

    setPremiumUserIds(current => {
      if (current.includes(user.id)) return current
      const updated = [...current, user.id]
      localStorage.setItem(PREMIUM_USERS_KEY, JSON.stringify(updated))
      return updated
    })
    return true
  }, [user])

  const deactivatePremium = useCallback(() => {
    if (!user) return

    setPremiumUserIds(current => {
      const updated = current.filter(id => id !== user.id)
      localStorage.setItem(PREMIUM_USERS_KEY, JSON.stringify(updated))
      return updated
    })
  }, [user])

  return (
    <PremiumContext.Provider value={{ isPremium, activatePremium, deactivatePremium }}>
      {children}
    </PremiumContext.Provider>
  )
}

export function usePremium() {
  const ctx = useContext(PremiumContext)
  if (!ctx) throw new Error('usePremium must be used within PremiumProvider')
  return ctx
}
