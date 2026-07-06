import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

const stages = [
  { label: 'Aptitudes',          icon: CheckIcon   },
  { label: 'Mapeo de Intereses', icon: ChartIcon   },
  { label: 'Resumen de Carrera', icon: CompassIcon },
]

const DURATION = 5000 // ms total
const STEP = 50        // ms per tick

export default function AnalizandoPerfil() {
  const navigate = useNavigate()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const increment = 100 / (DURATION / STEP)
    const timer = setInterval(() => {
      setProgress(p => Math.min(100, p + increment))
    }, STEP)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (progress >= 100) {
      const t = setTimeout(() => navigate('/resultados'), 500)
      return () => clearTimeout(t)
    }
  }, [progress, navigate])

  const activeStage = progress < 100 / 3 ? 0 : progress < 200 / 3 ? 1 : 2

  return (
    <div className="min-h-screen font-sans bg-surface flex flex-col">
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center px-6 pt-24 pb-16 text-center">
        <h1 className="text-3xl sm:text-4xl font-black text-primary mb-2 tracking-tight">
          Analizando tu perfil
        </h1>
        <p className="text-muted text-lg mb-10">Buscando tu futuro ideal...</p>

        <div className="w-full max-w-xl bg-white rounded-3xl shadow-[0_10px_40px_-15px_rgba(13,43,69,0.15)] border border-gray-100/80 p-8">

          {/* Progress header */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-bold text-primary">Buscando coincidencias</span>
            <span className="text-sm font-bold text-accent">{Math.round(progress)}%</span>
          </div>

          {/* Progress bar */}
          <div className="h-2 w-full bg-surface-2 rounded-full overflow-hidden mb-8">
            <div
              className="h-full bg-accent rounded-full transition-[width] duration-150 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Stage cards */}
          <div className="grid grid-cols-3 gap-4">
            {stages.map((stage, i) => {
              const threshold = ((i + 1) * 100) / 3
              const isCompleted = progress >= threshold - 0.01
              const isActive = !isCompleted && i === activeStage
              const Icon = stage.icon

              return (
                <div
                  key={stage.label}
                  className={`rounded-2xl border p-4 flex flex-col items-center gap-2.5 transition-all duration-300 ${
                    isActive ? 'border-accent/40 bg-accent/5' : 'border-gray-100 bg-white'
                  } ${!isActive && !isCompleted ? 'opacity-40' : ''}`}
                >
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${
                      isCompleted ? 'bg-green-500' : isActive ? 'bg-accent/15' : 'bg-surface'
                    }`}
                  >
                    {isCompleted
                      ? <CheckMark />
                      : <Icon color={isActive ? '#C4892A' : '#7A8DA0'} />}
                  </div>
                  <p className="text-xs font-bold text-primary leading-tight">{stage.label}</p>
                  <p className={`text-xs font-medium ${
                    isCompleted ? 'text-green-600' : isActive ? 'text-accent' : 'text-muted'
                  }`}>
                    {isCompleted ? 'Completado' : isActive ? 'Procesando...' : 'Pendiente'}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Info note */}
          <div className="mt-7 flex items-start gap-2.5 bg-surface rounded-xl px-4 py-3 text-left">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7A8DA0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 mt-0.5">
              <circle cx="12" cy="12" r="9" />
              <line x1="12" y1="11" x2="12" y2="16" />
              <circle cx="12" cy="8" r="0.6" fill="#7A8DA0" />
            </svg>
            <p className="text-xs text-muted leading-relaxed">
              Esto suele tardar entre 2 y 5 segundos para garantizar la máxima precisión en tu informe personalizado.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}

function CheckMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function CheckIcon({ color }) {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  )
}

function ChartIcon({ color }) {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  )
}

function CompassIcon({ color }) {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="m14.5 9.5-2 5-5 2 2-5 5-2z" />
    </svg>
  )
}
