import { createContext, useContext, useState, useEffect } from 'react'

const BookmarksContext = createContext(null)
const STORAGE_KEY = 'fm_bookmarks'
const FREE_LIMIT = 3

export function BookmarksProvider({ children }) {
  const [ids, setIds] = useState([])

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) setIds(JSON.parse(stored))
    } catch { /* ignore */ }
  }, [])

  const persist = (next) => {
    setIds(next)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  }

  const toggleBookmark = (careerId) => {
    setIds(prev => {
      const next = prev.includes(careerId)
        ? prev.filter(id => id !== careerId)
        : [...prev, careerId]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  const isBookmarked = (careerId) => ids.includes(careerId)

  const atLimit = () => ids.length >= FREE_LIMIT

  const remaining = () => FREE_LIMIT - ids.length

  return (
    <BookmarksContext.Provider value={{ ids, toggleBookmark, isBookmarked, atLimit, remaining, count: ids.length }}>
      {children}
    </BookmarksContext.Provider>
  )
}

export function useBookmarks() {
  const ctx = useContext(BookmarksContext)
  if (!ctx) throw new Error('useBookmarks debe usarse dentro de BookmarksProvider')
  return ctx
}
