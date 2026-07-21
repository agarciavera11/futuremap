import { Navigate, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import CareerImage from '../components/CareerImage'
import PremiumGate from '../components/PremiumGate'
import { useBookmarks } from '../context/BookmarksContext'
import {
  questions,
  ANSWERS_STORAGE_KEY,
  computeDimensionScores,
  topDimensions,
  rankCareers,
} from '../data/vocationalTest'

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
  const answers = readStoredAnswers()

  if (!answers) {
    return <Navigate to="/test" replace />
  }

  const dimensionScores = computeDimensionScores(answers)
  const [dim1, dim2] = topDimensions(dimensionScores, 2)
  const rankedCareers = rankCareers(dimensionScores)
  const topCareers = rankedCareers.slice(0, 3)

  const pctById = Object.fromEntries(dimensionScores.map(d => [d.id, d.pct]))

  const traitSocial = pctById.social >= 55
    ? { title: 'Enfoque Colaborativo', text: 'Prefieres construir soluciones en equipo, compartiendo ideas y escuchando distintas perspectivas antes de decidir.' }
    : { title: 'Enfoque Independiente', text: 'Avanzas muy bien por tu cuenta, tomando decisiones con autonomía y a tu propio ritmo de trabajo.' }

  const traitLead = pctById.verbal >= pctById.logico
    ? { title: 'Orientado al Liderazgo', text: 'Muestras una fuerte motivación para guiar a otros, tomar la iniciativa y comunicar una visión clara.' }
    : { title: 'Orientado a la Precisión', text: 'Te enfocas en hacer las cosas bien, cuidando cada detalle antes de dar el siguiente paso.' }

  return (
    <div className="min-h-screen font-sans bg-surface flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-20 px-6">
        <div className="max-w-5xl mx-auto">

          {/* Header */}
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-1.5 mb-5 shadow-sm">
              <TargetIcon />
              <span className="text-xs font-semibold tracking-widest uppercase text-muted">
                Perfil Vocacional Completado
              </span>
            </div>
            <h1 className="text-4xl font-black text-primary tracking-tight mb-4">
              Resumen de Resultados
            </h1>
            <div className="w-14 h-1 bg-accent rounded-full mx-auto mb-5" />
            <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed mb-6">
              Tu perfil destaca por una combinación excepcional de {dim1.label.toLowerCase()} y{' '}
              {dim2.label.toLowerCase()}. Este reporte detalla tus fortalezas y las trayectorias
              profesionales con mayor afinidad.
            </p>
            <button
              onClick={() => {
                sessionStorage.removeItem(ANSWERS_STORAGE_KEY)
                window.location.href = '/test'
              }}
              className="text-sm text-muted hover:text-primary transition-colors underline underline-offset-2"
            >
              Repetir el test
            </button>
          </div>

          {/* Dimensiones del Perfil */}
          <section className="mb-16">
            <h2 className="text-2xl font-black text-primary mb-2">Dimensiones del Perfil</h2>
            <p className="text-muted text-sm mb-8">Cada dimensión mide una faceta clave de tu personalidad vocational según tus respuestas.</p>
            <div className="space-y-6">
              {dimensionScores.map(d => (
                <div key={d.id}>
                  <div className="flex justify-between mb-1 text-sm font-semibold">
                    <span className="text-primary">{d.label}</span>
                    <span className="text-muted">{d.pct}%</span>
                  </div>
                  <p className="text-muted text-xs mb-2 leading-relaxed">{d.description}</p>
                  <div className="h-2.5 bg-surface-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${d.barColor} transition-all duration-700 ease-out`}
                      style={{ width: `${d.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Carreras Recomendadas */}
          <section className="mb-16">
            <h2 className="text-2xl font-black text-primary mb-1">Carreras Recomendadas</h2>
            <p className="text-muted mb-8">Basado en tu afinidad calculada y demanda laboral actual.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {topCareers.map(career => (
                <CareerCard key={career.id} career={career} />
              ))}
            </div>
          </section>

          {/* Análisis Personalizado */}
          <PremiumGate featureName="Análisis detallado del reporte">
            <section className="relative overflow-hidden bg-white rounded-3xl shadow-[0_10px_40px_-15px_rgba(13,43,69,0.15)] border border-gray-100 p-8 sm:p-10">
              <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-surface-2/60 blur-2xl" aria-hidden="true" />
              <h2 className="relative text-2xl font-black text-primary mb-8">
                Análisis Personalizado del Reporte
              </h2>
            <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-6">
              <AnalysisCard
                title={`${dim1.label} (${dim1.pct}%)`}
                text={dim1.description}
                borderClass="border-primary"
              />
              <AnalysisCard
                title={`${dim2.label} (${dim2.pct}%)`}
                text={dim2.description}
                borderClass="border-accent"
              />
              <AnalysisCard
                title={traitSocial.title}
                text={traitSocial.text}
                borderClass="border-gray-300"
              />
              <AnalysisCard
                title={traitLead.title}
                text={traitLead.text}
                borderClass="border-gray-300"
              />
            </div>
          </section>
          </PremiumGate>

          {/* Descargar Reporte */}
          <div className="mt-10 text-center">
            <PremiumGate featureName="Reporte PDF detallado">
              <button
                onClick={() => {
                  const blob = new Blob([
                    `REPORTE VOCACIONAL - FUTUREMAP\n${'='.repeat(40)}\n\n` +
                    `Fecha: ${new Date().toLocaleDateString('es-EC')}\n\n` +
                    `PERFIL VOCACIONAL\n${'-'.repeat(20)}\n` +
                    dimensionScores.map(d => `${d.label}: ${d.pct}%`).join('\n') + '\n\n' +
                    `DIMENSIONES DESTACADAS\n${'-'.repeat(20)}\n` +
                    `1. ${dim1.label} (${dim1.pct}%)\n   ${dim1.description}\n\n` +
                    `2. ${dim2.label} (${dim2.pct}%)\n   ${dim2.description}\n\n` +
                    `CARRERAS RECOMENDADAS\n${'-'.repeat(20)}\n` +
                    topCareers.map((c, i) => `${i + 1}. ${c.name} — Match: ${c.match}%\n   ${c.tagline}`).join('\n\n') + '\n\n' +
                    `TRATOS DESTACADOS\n${'-'.repeat(20)}\n` +
                    `${traitSocial.title}: ${traitSocial.text}\n\n` +
                    `${traitLead.title}: ${traitLead.text}\n`
                  ], { type: 'text/plain;charset=utf-8' })
                  const url = URL.createObjectURL(blob)
                  const a = document.createElement('a')
                  a.href = url
                  a.download = 'reporte-vocacional-futuremap.txt'
                  a.click()
                  URL.revokeObjectURL(url)
                }}
                className="inline-flex items-center gap-2 bg-primary text-white text-sm font-bold px-6 py-3 rounded-xl hover:bg-primary/90 transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                </svg>
                Descargar reporte
              </button>
            </PremiumGate>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

function CareerCard({ career }) {
  const { isBookmarked, toggleBookmark } = useBookmarks()
  const saved = isBookmarked(career.id)

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
      <div className="relative h-36">
        <CareerImage career={career} />
        <div className="absolute top-3 right-3 bg-white rounded-full pl-1.5 pr-2.5 py-1 flex items-center gap-1.5 shadow-sm">
          <span className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
            <svg width="8" height="8" viewBox="0 0 12 12" fill="none">
              <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-[11px] font-bold text-primary whitespace-nowrap">{career.match}% Match</span>
        </div>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-primary font-bold text-lg mb-2 leading-snug">{career.name}</h3>
        <p className="text-muted text-sm leading-relaxed mb-4 flex-1">{career.tagline}</p>
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <Link to={`/carreras/${career.id}`} className="text-primary text-sm font-semibold hover:underline">Detalles</Link>
          <button
            aria-label={saved ? 'Quitar de guardados' : 'Guardar'}
            onClick={() => toggleBookmark(career.id)}
            className={`transition-colors ${saved ? 'text-accent' : 'text-muted hover:text-primary'}`}
          >
            <BookmarkIcon filled={saved} />
          </button>
        </div>
      </div>
    </div>
  )
}

function AnalysisCard({ title, text, borderClass }) {
  return (
    <div className={`rounded-2xl border-l-4 ${borderClass} bg-surface/60 pl-5 pr-5 py-5`}>
      <h3 className="font-bold text-primary text-base mb-2">{title}</h3>
      <p className="text-muted text-sm leading-relaxed">{text}</p>
    </div>
  )
}

function TargetIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#7A8DA0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" fill="#7A8DA0" />
    </svg>
  )
}

function BookmarkIcon({ filled }) {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" />
    </svg>
  )
}

