import { Link, Navigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ResultsView from '../components/ResultsView'
import { useAuth } from '../context/AuthContext'
import { loadUserResults } from '../data/vocationalTest'

export default function Dashboard() {
  const { user, loading } = useAuth()

  if (loading) return null
  if (!user) return <Navigate to="/" replace />

  const saved = loadUserResults(user.id)

  return (
    <div className="min-h-screen font-sans bg-surface flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-20 px-6">
        <div className="max-w-5xl mx-auto mb-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary text-white font-bold flex items-center justify-center flex-shrink-0">
              {user.avatar}
            </div>
            <div>
              <h1 className="text-2xl font-black text-primary">Hola, {user.name.split(' ')[0]}</h1>
              <p className="text-muted text-sm">{user.email}</p>
            </div>
          </div>
        </div>

        {saved ? (
          <>
            <div className="max-w-5xl mx-auto mb-2">
              <p className="text-muted text-xs">
                Test completado el {new Date(saved.completedAt).toLocaleDateString('es-EC', { day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            </div>
            <ResultsView answers={saved.answers} />
          </>
        ) : (
          <div className="max-w-5xl mx-auto">
            <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
              <div className="w-14 h-14 rounded-full bg-surface flex items-center justify-center mx-auto mb-5">
                <EmptyIcon />
              </div>
              <h2 className="text-xl font-black text-primary mb-2">Aún no tienes resultados guardados</h2>
              <p className="text-muted text-sm mb-6 max-w-sm mx-auto">
                Haz el test vocacional para descubrir tu perfil y guardarlo aquí en tu dashboard.
              </p>
              <Link
                to="/test"
                className="inline-block bg-primary text-white text-sm font-bold px-6 py-3 rounded-xl hover:bg-primary/90 transition-colors"
              >
                Empezar el Test
              </Link>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}

function EmptyIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7A8DA0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  )
}
