import { useState } from 'react'
import { useParams, Link, Navigate, useSearchParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import PremiumGate from '../components/PremiumGate'
import { getUniversityCareerProgram } from '../data/universityPrograms'
import { getUniversityColor, getInitials } from '../utils/placeholders'

const AVATAR_COLORS = ['#0D2B45', '#C4892A', '#2F6F5E', '#7A4FA0']

export default function UniversidadPrograma() {
  const { careerId, universityId } = useParams()
  const [searchParams] = useSearchParams()
  const initialTab = searchParams.get('tab') === 'malla' ? 'malla' : 'foro'
  const [tab, setTab] = useState(initialTab)

  const program = getUniversityCareerProgram(universityId, careerId)
  if (!program) {
    return <Navigate to="/carreras" replace />
  }

  const { university, career, programName, nationalRank, years, semesters,
    difficulty, salaryMin, salaryMax, employability, curriculum, rating,
    testimonials, officialUrl, mallaUrl } = program

  const difficultyClass = difficulty === 'Alta' ? 'text-red-600' : difficulty === 'Media' ? 'text-amber-600' : 'text-green-600'

  return (
    <div className="min-h-screen font-sans bg-surface flex flex-col">
      <Navbar />

      <main className="flex-1 pt-16">

        {/* Breadcrumb */}
        <div className="bg-white border-b border-gray-100">
          <div className="max-w-5xl mx-auto px-6 py-3 flex items-center gap-2 text-sm flex-wrap">
            <Link to="/carreras" className="text-muted hover:text-primary transition-colors">Explorador</Link>
            <span className="text-gray-300">·</span>
            <Link to={`/carreras/${career.id}`} className="text-muted hover:text-primary transition-colors">{career.name}</Link>
            <span className="text-gray-300">·</span>
            <span className="text-primary font-medium">{university.name}</span>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 py-8">

          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-8">
            <div className="flex gap-4">
              <div className="w-16 h-16 rounded-2xl bg-white border border-gray-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
                {university.logo ? (
                  <img src={university.logo} alt={university.name} className="w-full h-full object-contain p-2" />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center"
                    style={{ background: getUniversityColor(university.id) }}
                  >
                    <span className="text-white text-lg font-black">{getInitials(university.name)}</span>
                  </div>
                )}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-accent text-white text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full">
                    Acreditada
                  </span>
                  <span className="bg-surface text-primary text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full">
                    Top {nationalRank} Nacional
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-primary tracking-tight mb-2">
                  {university.fullName}
                </h1>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted">
                  <span className="flex items-center gap-1.5"><MapPinIcon /> {university.city}, Ecuador</span>
                  <span className="flex items-center gap-1.5"><CapIcon /> {programName}</span>
                  <span className="flex items-center gap-1.5"><CalendarIcon /> {semesters} Semestres</span>
                </div>
              </div>
            </div>

            <div className="flex flex-row lg:flex-col gap-3 flex-shrink-0">
              <a
                href={officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-primary/90 active:scale-95 transition-all duration-150 whitespace-nowrap"
              >
                <DocIcon /> Página Oficial
              </a>
              <a
                href={mallaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-primary/90 active:scale-95 transition-all duration-150 whitespace-nowrap"
              >
                <DocIcon /> Descargar Malla
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            <StatCard icon={<ClockStatIcon />} label="Duración" value={`${years} Años`} tip="Tiempo total estimado para completar la carrera" />
            <StatCard icon={<MoneyIcon />} label="Salario Inicial" value={`$${salaryMin} - $${salaryMax} / mes`} small tip="Rango salarial mensual estimado para egresados recientes" />
            <StatCard icon={<TargetStatIcon />} label="Empleabilidad" value={`${employability}%`} tip="% de egresados que consiguen empleo en menos de 1 año" />
            <StatCard icon={<WarningStatIcon />} label="Dificultad" value={difficulty} valueClass={difficultyClass} tip="Nivel de exigencia académica según opiniones de estudiantes" />
          </div>

          {/* Tabs */}
          <div className="flex gap-8 border-b border-gray-200 mb-8">
            <button
              onClick={() => setTab('foro')}
              className={`pb-3 text-sm font-semibold border-b-2 transition-colors ${
                tab === 'foro' ? 'text-primary border-primary' : 'text-muted border-transparent hover:text-primary'
              }`}
            >
              Foro y Experiencias Reales
            </button>
            <button
              onClick={() => setTab('malla')}
              className={`pb-3 text-sm font-semibold border-b-2 transition-colors ${
                tab === 'malla' ? 'text-primary border-primary' : 'text-muted border-transparent hover:text-primary'
              }`}
            >
              Plan de Estudios y Malla
            </button>
          </div>

          {tab === 'foro' ? <ForoTab rating={rating} testimonials={testimonials} /> : <MallaTab curriculum={curriculum} />}
        </div>
      </main>

      <Footer />
    </div>
  )
}

function StatCard({ icon, label, value, valueClass = 'text-primary', small = false, tip }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4 text-center" title={tip}>
      <div className="flex justify-center mb-1.5 text-muted">{icon}</div>
      <p className="text-[11px] text-muted mb-1">{label}</p>
      <p className={`font-black ${small ? 'text-base' : 'text-lg'} ${valueClass}`}>{value}</p>
    </div>
  )
}

function MallaTab({ curriculum }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-black text-primary">Malla Curricular por Niveles</h2>
          <p className="text-muted text-xs mt-1">Plan de estudios organizado por semestres. Los créditos indican la carga académica de cada materia.</p>
        </div>
        <div className="flex items-center gap-4 text-xs text-muted">
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-500 inline-block" />Alta dificultad</span>
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-green-500 inline-block" />Requisito superado</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {curriculum.map((level, i) => (
          <div key={level.name}>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                {i + 1}
              </span>
              <h3 className="text-xs font-bold uppercase tracking-wide text-primary">{level.name}</h3>
            </div>
            <div className="space-y-3">
              {level.courses.map(course => (
                <div
                  key={course.name}
                  className={`bg-white rounded-xl border p-3.5 ${course.current ? 'border-primary border-2' : 'border-gray-100'}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-primary leading-snug">{course.name}</p>
                      <p className="text-xs text-muted mt-0.5">{course.credits} Créditos</p>
                    </div>
                    <div className="flex-shrink-0 flex items-center gap-1.5">
                      {course.completed && <SmallCheckDot />}
                      {course.difficulty === 'alta' && (
                        <span className="bg-orange-50 text-orange-600 text-[10px] font-bold px-1.5 py-0.5 rounded">ALTA</span>
                      )}
                      {course.current && <ChevronRightIcon />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ForoTab({ rating, testimonials }) {
  const [showForm, setShowForm] = useState(false)
  const [formRating, setFormRating] = useState(0)
  const [formText, setFormText] = useState('')
  const [formSent, setFormSent] = useState(false)
  const [sortBy, setSortBy] = useState('recientes')
  const [sortOpen, setSortOpen] = useState(false)

  const sortedTestimonials = [...testimonials].sort((a, b) => {
    if (sortBy === 'utiles') return b.helpful - a.helpful
    if (sortBy === 'rating') return b.rating - a.rating
    return 0
  })

  const sortLabels = { recientes: 'Más recientes', utiles: 'Más útiles', rating: 'Mejor valorados' }

  const handleSubmitTestimonial = () => {
    if (!formRating || !formText.trim()) return
    setFormSent(true)
    setTimeout(() => {
      setFormSent(false)
      setShowForm(false)
      setFormRating(0)
      setFormText('')
    }, 2500)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

      <div className="lg:col-span-1 space-y-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h3 className="text-sm font-bold text-primary mb-4">Opinión General</h3>
          <div className="text-center mb-5">
            <p className="text-5xl font-black text-primary mb-1.5">{rating.average}</p>
            <div className="flex justify-center gap-0.5 mb-1.5">
              <Stars value={rating.average} size={16} />
            </div>
            <p className="text-xs text-muted">Basado en {rating.total} opiniones</p>
          </div>
          <div className="space-y-1.5 mb-5">
            {[5, 4, 3, 2, 1].map(n => (
              <div key={n} className="flex items-center gap-2">
                <span className="text-xs text-muted w-2">{n}</span>
                <div className="flex-1 h-1.5 bg-surface-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${n >= 4 ? 'bg-green-500' : n === 3 ? 'bg-amber-400' : 'bg-red-400'}`}
                    style={{ width: `${rating.breakdown[n]}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="w-full border border-gray-200 rounded-xl py-2.5 text-sm font-semibold text-primary hover:bg-surface transition-colors flex items-center justify-center gap-2"
          >
            <DocIcon color="#0D2B45" /> Dejar un testimonio
          </button>
        </div>

        <div className="bg-primary rounded-2xl p-6 text-white">
          <h3 className="font-bold mb-2">Comunidad Verificada</h3>
          <p className="text-white/70 text-sm leading-relaxed mb-4">
            Todas las reseñas provienen de personas reales. Así verificamos su identidad:
          </p>
          <ul className="space-y-3 mb-4">
            <li className="flex items-start gap-2.5">
              <span className="mt-0.5 w-5 h-5 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
              <span className="text-white/80 text-xs leading-snug">Matrícula vigente verificada con la institución</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-0.5 w-5 h-5 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
              <span className="text-white/80 text-xs leading-snug">Título validado por la universidad (para egresados)</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-0.5 w-5 h-5 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
              <span className="text-white/80 text-xs leading-snug">Reseñas moderadas por nuestro equipo antes de publicarse</span>
            </li>
          </ul>
          <div className="flex -space-x-2">
            {AVATAR_COLORS.map((color, i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-full border-2 border-primary flex items-center justify-center text-white text-xs font-bold"
                style={{ backgroundColor: color }}
              >
                {String.fromCharCode(65 + i)}
              </div>
            ))}
            <div className="w-8 h-8 rounded-full border-2 border-primary bg-white/20 flex items-center justify-center text-white text-[10px] font-bold">
              +{Math.max(0, rating.total - AVATAR_COLORS.length)}
            </div>
          </div>
        </div>
      </div>

      {showForm && (
        <div className="lg:col-span-3">
          <PremiumGate featureName="Publicar testimonios verificados">
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              {formSent ? (
            <div className="text-center py-6">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
              </div>
              <p className="text-green-700 font-bold">Testimonio enviado</p>
              <p className="text-green-600/70 text-sm mt-1">Aparecerá tras moderación. ¡Gracias!</p>
            </div>
          ) : (
            <>
              <h4 className="font-bold text-primary mb-3">Deja tu testimonio</h4>
              <div className="mb-3">
                <p className="text-xs text-muted mb-1.5">Tu calificación:</p>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map(n => (
                    <button
                      key={n}
                      onClick={() => setFormRating(n)}
                      className="transition-colors"
                    >
                      <Stars value={n <= formRating ? n : 0} size={18} />
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                value={formText}
                onChange={e => setFormText(e.target.value)}
                rows={3}
                placeholder="Cuéntanos tu experiencia con esta carrera..."
                className="w-full border border-gray-200 rounded-xl p-3 text-sm text-primary placeholder:text-muted/50 focus:outline-none focus:border-primary/30 resize-none"
              />
              <div className="flex justify-end gap-2 mt-3">
                <button
                  onClick={() => { setShowForm(false); setFormRating(0); setFormText('') }}
                  className="px-4 py-2 rounded-xl text-sm text-muted hover:text-primary transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSubmitTestimonial}
                  disabled={!formRating || !formText.trim()}
                  className="px-4 py-2 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-40"
                >
                  Enviar
                </button>
              </div>
            </>
          )}
        </div>
          </PremiumGate>
        </div>
      )}

      <div className="lg:col-span-2">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-bold text-primary">{testimonials.length} Testimonios</h3>
          <div className="relative">
            <button
              onClick={() => setSortOpen(!sortOpen)}
              className="text-xs text-muted flex items-center gap-1 hover:text-primary transition-colors"
            >
              Ordenar por: <span className="font-semibold text-primary">{sortLabels[sortBy]}</span>
              <ChevronDownIcon />
            </button>
            {sortOpen && (
              <div className="absolute right-0 top-full mt-1 bg-white border border-gray-100 rounded-xl shadow-lg z-10 py-1 min-w-[160px]">
                {Object.entries(sortLabels).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => { setSortBy(key); setSortOpen(false) }}
                    className={`w-full text-left px-3 py-2 text-xs hover:bg-surface transition-colors ${sortBy === key ? 'text-primary font-semibold' : 'text-muted'}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="space-y-4">
          {sortedTestimonials.map((t, i) => (
            <TestimonialCard key={i} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </div>
  )
}

function TestimonialCard({ testimonial, index }) {
  const initial = testimonial.role.trim().charAt(0).toUpperCase()
  const [showReply, setShowReply] = useState(false)
  const [replyText, setReplyText] = useState('')
  const [sent, setSent] = useState(false)
  const [helpfulCount, setHelpfulCount] = useState(testimonial.helpful)
  const [voted, setVoted] = useState(() => {
    try {
      const votes = JSON.parse(localStorage.getItem('fm_helpful_votes') || '[]')
      return votes.includes(index)
    } catch { return false }
  })

  const toggleHelpful = () => {
    try {
      const votes = JSON.parse(localStorage.getItem('fm_helpful_votes') || '[]')
      if (voted) {
        const next = votes.filter(i => i !== index)
        localStorage.setItem('fm_helpful_votes', JSON.stringify(next))
        setHelpfulCount(c => c - 1)
      } else {
        votes.push(index)
        localStorage.setItem('fm_helpful_votes', JSON.stringify(votes))
        setHelpfulCount(c => c + 1)
      }
    } catch { /* ignore */ }
    setVoted(v => !v)
  }

  const handleSendReply = () => {
    if (!replyText.trim()) return
    setSent(true)
    setReplyText('')
    setTimeout(() => { setSent(false); setShowReply(false) }, 2000)
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5">
      <div className="flex items-start justify-between mb-3 gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-sm flex-shrink-0">
            {initial}
          </div>
          <p className="text-sm font-semibold text-primary flex items-center gap-1.5">
            {testimonial.role}
            <VerifiedIcon />
          </p>
        </div>
        <div className="flex gap-0.5 flex-shrink-0">
          <Stars value={testimonial.rating} size={13} />
        </div>
      </div>
      <p className="text-muted text-sm leading-relaxed mb-3">{testimonial.text}</p>
      <div className="flex items-center gap-4 text-xs text-muted">
        <button
          onClick={toggleHelpful}
          className={`flex items-center gap-1.5 transition-colors ${voted ? 'text-accent font-semibold' : 'hover:text-primary'}`}
        >
          <ThumbsUpIcon /> Esta reseña me fue útil ({helpfulCount})
        </button>
        <button
          onClick={() => setShowReply(!showReply)}
          className="flex items-center gap-1.5 hover:text-primary transition-colors"
        >
          <ReplyIcon /> Responder
        </button>
        <span>{testimonial.timeAgo}</span>
      </div>

      {showReply && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          {sent ? (
            <p className="text-green-600 text-sm font-medium">Respuesta enviada (aparecerá tras moderación).</p>
          ) : (
            <div className="flex gap-2">
              <input
                type="text"
                value={replyText}
                onChange={e => setReplyText(e.target.value)}
                placeholder="Escribe tu respuesta..."
                className="flex-1 bg-surface border border-gray-200 rounded-xl px-3.5 py-2 text-sm text-primary placeholder:text-muted outline-none focus:border-primary transition-colors"
                onKeyDown={e => e.key === 'Enter' && handleSendReply()}
              />
              <button
                onClick={handleSendReply}
                className="bg-primary text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-primary/90 active:scale-95 transition-all duration-150"
              >
                Enviar
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function Stars({ value, size = 14 }) {
  const filled = Math.round(value)
  return (
    <>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={i < filled ? '#C4892A' : 'none'} stroke={i < filled ? '#C4892A' : '#D1D5DB'} strokeWidth="1.5">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </>
  )
}

function BuildingIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7A8DA0" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18" />
      <path d="M5 21V7l7-4 7 4v14" />
      <path d="M9 21v-6h6v6" />
      <path d="M9 11h.01M12 11h.01M15 11h.01M9 15h.01M15 15h.01" />
    </svg>
  )
}

function MapPinIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#7A8DA0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
    </svg>
  )
}

function CapIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7A8DA0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10 12 5 2 10l10 5 10-5z" />
      <path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" />
    </svg>
  )
}

function CalendarIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#7A8DA0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  )
}

function DocIcon({ color = 'white' }) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  )
}

function ClockStatIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7A8DA0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 7 12 12 15.5 14" />
    </svg>
  )
}

function MoneyIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7A8DA0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <text x="12" y="15.5" textAnchor="middle" fill="#7A8DA0" stroke="none" fontSize="9" fontWeight="bold" fontFamily="Inter, sans-serif">$</text>
    </svg>
  )
}

function TargetStatIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7A8DA0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" fill="#7A8DA0" />
    </svg>
  )
}

function WarningStatIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7A8DA0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <line x1="12" y1="8" x2="12" y2="13" />
      <circle cx="12" cy="16.5" r="0.6" fill="#7A8DA0" />
    </svg>
  )
}

function SmallCheckDot() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <polyline points="8.5 12 11 14.5 15.5 9.5" />
    </svg>
  )
}

function ChevronRightIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0D2B45" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  )
}

function ChevronDownIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#0D2B45" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

function VerifiedIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#16A34A">
      <path d="M12 2 9.5 4.5 6 4l-.5 3.5L2 9l2 3-2 3 3.5 1.5L6 20l3.5-.5L12 22l2.5-2.5L18 20l.5-3.5L22 15l-2-3 2-3-3.5-1.5L18 4l-3.5.5z" />
      <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  )
}

function ThumbsUpIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 10v12" />
      <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
    </svg>
  )
}

function ReplyIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 14 4 9 9 4" />
      <path d="M20 20v-7a4 4 0 0 0-4-4H4" />
    </svg>
  )
}
