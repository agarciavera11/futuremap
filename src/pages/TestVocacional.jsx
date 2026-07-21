import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { questions, ANSWERS_STORAGE_KEY } from '../data/vocationalTest'

const options = [
  { line1: 'No me interesa',   line2: 'Se me hace difícil' },
  { line1: 'Me da igual',      line2: 'Con esfuerzo lo logro' },
  { line1: 'Me da curiosidad', line2: 'Soy bueno en esto' },
  { line1: 'Me apasiona',      line2: 'Destaco mucho' },
]

function loadProgress() {
  try {
    const raw = sessionStorage.getItem(ANSWERS_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed) && parsed.length === questions.length && parsed.every(v => v === null || typeof v === 'number')) {
      return parsed
    }
  } catch { /* ignore */ }
  return null
}

function saveProgress(answers) {
  sessionStorage.setItem(ANSWERS_STORAGE_KEY, JSON.stringify(answers))
}

export default function TestVocacional() {
  const navigate = useNavigate()
  const total = questions.length

  const saved = loadProgress()
  const firstUnanswered = saved ? saved.findIndex(v => v === null) : -1

  const [index, setIndex]     = useState(firstUnanswered >= 0 ? firstUnanswered : 0)
  const [answers, setAnswers] = useState(saved || Array(total).fill(null))
  const [finished, setFinished] = useState(firstUnanswered === -1 && saved !== null)

  const progress = ((index + (finished ? 1 : 0)) / total) * 100

  const handleBack = () => {
    if (index === 0) navigate('/')
    else setIndex(i => i - 1)
  }

  const handleSelect = value => {
    const next = [...answers]
    next[index] = value
    setAnswers(next)
    saveProgress(next)
    if (document.activeElement) document.activeElement.blur()

    setTimeout(() => {
      if (index === total - 1) setFinished(true)
      else setIndex(i => i + 1)
    }, 180)
  }

  return (
    <div className="min-h-screen font-sans bg-surface flex flex-col">
      <Navbar />

      {/* Progress bar */}
      <div className="fixed top-16 inset-x-0 z-40 h-1 bg-surface-2">
        <div
          className="h-full bg-accent transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <main className="flex-1 flex items-start justify-center px-6 pt-28 pb-16">
        <div className="w-full max-w-3xl bg-white rounded-3xl shadow-[0_10px_40px_-15px_rgba(13,43,69,0.15)] border border-gray-100/80 px-8 sm:px-14 py-8">

          {/* Back link */}
          <button
            onClick={handleBack}
            className="flex items-center gap-1 text-sm font-medium text-muted hover:text-primary transition-colors -ml-1 mb-6"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Regresar
          </button>

          {finished ? (
            <Completed navigate={navigate} />
          ) : (
            <>
              {/* Counter */}
              <p className="text-center text-sm font-medium text-muted mb-7">
                Pregunta {index + 1} de {total}
              </p>

              {/* Icon */}
              <div className="flex justify-center mb-7">
                <div className="w-14 h-14 rounded-2xl bg-surface flex items-center justify-center shadow-sm">
                  <BrainIcon />
                </div>
              </div>

              {/* Question */}
              <h1 className="text-center text-2xl sm:text-[1.75rem] font-bold text-primary leading-snug max-w-2xl mx-auto mb-10">
                {questions[index]}
              </h1>

              {/* Options */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-4 max-w-2xl mx-auto mb-10">
                {options.map((opt, i) => {
                  const selected = answers[index] === i
                  return (
                    <button
                      key={i}
                      onClick={() => handleSelect(i)}
                      className="group flex flex-col items-center text-center focus:outline-none"
                    >
                      <span
                        className={`w-10 h-10 rounded-full border-2 mb-3 flex items-center justify-center transition-all duration-150 ${
                          selected
                            ? 'border-accent bg-accent'
                            : 'border-gray-300 group-hover:border-accent group-hover:scale-105'
                        }`}
                      >
                        {selected && <span className="w-3.5 h-3.5 rounded-full bg-white" />}
                      </span>
                      <span className={`text-sm leading-tight transition-colors ${selected ? 'text-primary font-semibold' : 'text-muted group-hover:text-primary'}`}>
                        {opt.line1}/<br />{opt.line2}
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Reassurance */}
              <p className="text-center text-sm text-muted">
                Sé lo más honesto posible. No hay respuestas equivocadas.
              </p>
            </>
          )}
        </div>
      </main>

      {/* Footer strip */}
      <div className="pb-8 flex items-center justify-center gap-3 text-sm text-muted">
        <span className="flex items-center gap-1.5">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <polyline points="8.5 12 11 14.5 15.5 9.5" />
          </svg>
          Test Validado
        </span>
        <span className="text-gray-300">•</span>
        <span>Tiempo estimado: 8 mins</span>
      </div>
    </div>
  )
}

function BrainIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0D2B45" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5a3 3 0 0 0-3 3 2.5 2.5 0 0 0-1.5 4.5A2.5 2.5 0 0 0 9 17a2.5 2.5 0 0 0 3 0V5Z" />
      <path d="M12 5a3 3 0 0 1 3 3 2.5 2.5 0 0 1 1.5 4.5A2.5 2.5 0 0 1 15 17a2.5 2.5 0 0 1-3 0" />
      <path d="M12 8v9" />
      <circle cx="15.5" cy="10.5" r="0.6" fill="#0D2B45" />
      <circle cx="8.5" cy="12.5" r="0.6" fill="#0D2B45" />
    </svg>
  )
}

function Completed({ navigate }) {
  return (
    <div className="text-center py-8">
      <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-6">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
      <h1 className="text-3xl font-black text-primary mb-3">¡Test completado!</h1>
      <p className="text-muted text-lg max-w-md mx-auto mb-8">
        Estamos analizando tus respuestas para construir tu perfil vocacional y tus carreras afines.
      </p>
      <button
        onClick={() => navigate('/test/analizando')}
        className="bg-primary text-white font-bold px-8 py-4 rounded-2xl hover:bg-primary/90 active:scale-95 transition-all duration-150 shadow-lg shadow-primary/20"
      >
        Ver mis resultados
      </button>
    </div>
  )
}
