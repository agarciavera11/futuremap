import { useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ResultsView from '../components/ResultsView'
import { useAuth } from '../context/AuthContext'
import { questions, ANSWERS_STORAGE_KEY, saveUserResults } from '../data/vocationalTest'

function readStoredAnswers() {
  try {
    const raw = sessionStorage.getItem(ANSWERS_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed) && parsed.length === questions.length && parsed.every(v => typeof v === 'number')) {
      return parsed
    }
  } catch {
    // ignore malformed storage
  }
  return null
}

export default function Resultados() {
  const { user } = useAuth()
  const answers = readStoredAnswers()

  useEffect(() => {
    if (user && answers) {
      saveUserResults(user.id, answers)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, answers ? answers.join(',') : null])

  if (!answers) {
    return <Navigate to="/test" replace />
  }

  return (
    <div className="min-h-screen font-sans bg-surface flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-20 px-6">
        <ResultsView answers={answers} />
      </main>
      <Footer />
    </div>
  )
}
