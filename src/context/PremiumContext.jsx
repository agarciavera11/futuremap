import { createContext, useContext, useState, useCallback } from 'react'

const PremiumContext = createContext(null)

export function PremiumProvider({ children }) {
  const [isPremium, setIsPremium] = useState(() => {
    try {
      return localStorage.getItem('fm_premium') === 'true'
    } catch { return false }
  })

  const activatePremium = useCallback(() => {
    localStorage.setItem('fm_premium', 'true')
    setIsPremium(true)
  }, [])

  const deactivatePremium = useCallback(() => {
    localStorage.removeItem('fm_premium')
    setIsPremium(false)
  }, [])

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
