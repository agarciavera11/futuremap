import { useParams, Link, Navigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { getCareerById } from '../data/careers'
import { getUniversitiesForCareer } from '../data/universities'
import { getUniversityCareerProgram } from '../data/universityPrograms'

export default function DetalleCarrera() {
  const { id } = useParams()
  const career = getCareerById(id)

  if (!career) {
    return <Navigate to="/carreras" replace />
  }

  const universities = getUniversitiesForCareer(career.id)

  return (
    <div className="min-h-screen font-sans bg-surface flex flex-col">
      <Navbar />

      <main className="flex-1 pt-16">

        {/* Breadcrumb */}
        <div className="bg-white border-b border-gray-100">
          <div className="max-w-5xl mx-auto px-6 py-3 flex items-center gap-2 text-sm">
            <Link to="/carreras" className="text-muted hover:text-primary transition-colors">Explorador</Link>
            <span className="text-gray-300">·</span>
            <span className="text-primary font-medium">{career.name}</span>
          </div>
        </div>

        {/* Cover */}
        <div className="relative h-72 sm:h-80 overflow-hidden bg-gradient-to-br from-primary to-primary/70">
          {career.image ? (
            <img src={career.image} alt={career.name} className="absolute inset-0 w-full h-full object-cover" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="white" strokeOpacity="0.15" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="m21 15-5-5L5 21" />
              </svg>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />

          <div className="relative h-full max-w-5xl mx-auto px-6 flex flex-col justify-end pb-8">
            <div className="flex items-center gap-2 mb-4">
              <span className={`text-xs font-bold uppercase tracking-wide px-3 py-1.5 rounded-full ${
                career.demand === 'Alta Demanda' ? 'bg-accent text-white' : 'bg-white/20 text-white backdrop-blur-sm'
              }`} title="Nivel de demanda de profesionales en el mercado laboral ecuatoriano">
                {career.demand}
              </span>
              <span className="flex items-center gap-1.5 text-xs font-semibold text-white bg-white/15 backdrop-blur-sm px-3 py-1.5 rounded-full" title="Crecimiento promedio anual de empleo en esta área">
                <TrendUpIcon />
                {career.growth}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-3">{career.name}</h1>
            <p className="text-white/80 text-lg max-w-xl">{career.heroTagline}</p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 py-12">

          {/* About + Daily life */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-16">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-black text-primary mb-4">¿De qué trata esta carrera?</h2>
              <div className="space-y-4 mb-8">
                {career.description.map((paragraph, i) => (
                  <p key={i} className="text-muted leading-relaxed">{paragraph}</p>
                ))}
              </div>

              <p className="text-xs font-bold uppercase tracking-widest text-muted mb-3">
                Habilidades y Competencias
              </p>
              <p className="text-muted text-xs mb-3">Estas son las aptitudes clave que desarrollarás durante la carrera y que el mercado laboral valora más.</p>
              <div className="flex flex-wrap gap-2">
                {career.skills.map(skill => (
                  <span key={skill} className="bg-surface text-primary text-sm font-medium px-3.5 py-1.5 rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-primary rounded-3xl p-6 text-white h-fit">
              <h3 className="font-bold text-lg mb-5">Un Día en la Vida</h3>
              <div className="space-y-5">
                {career.dailyLife.map((item, i) => (
                  <div key={i} className={i < career.dailyLife.length - 1 ? 'pb-5 border-b border-white/10' : ''}>
                    <div className="flex items-center gap-2 mb-1.5">
                      <ClockIcon />
                      <span className="text-sm font-bold">{item.time}</span>
                    </div>
                    <p className="text-white/70 text-sm leading-snug">{item.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pros / Cons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <div className="rounded-2xl border-2 border-green-200 bg-green-50/40 p-6">
              <div className="flex items-center gap-2 mb-5">
                <CheckCircleIcon />
                <h3 className="font-bold text-primary text-lg">Lo Bueno</h3>
              </div>
              <div className="space-y-4">
                {career.pros.map(item => (
                  <div key={item.title} className="flex items-start gap-3">
                    <span className="mt-0.5 flex-shrink-0"><SmallCheckIcon /></span>
                    <div>
                      <p className="font-semibold text-primary text-sm mb-0.5">{item.title}</p>
                      <p className="text-muted text-sm leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border-2 border-red-200 bg-red-50/40 p-6">
              <div className="flex items-center gap-2 mb-5">
                <WarningCircleIcon />
                <h3 className="font-bold text-primary text-lg">Las Dificultades</h3>
              </div>
              <div className="space-y-4">
                {career.cons.map(item => (
                  <div key={item.title} className="flex items-start gap-3">
                    <span className="mt-0.5 flex-shrink-0"><SmallWarningIcon /></span>
                    <div>
                      <p className="font-semibold text-primary text-sm mb-0.5">{item.title}</p>
                      <p className="text-muted text-sm leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Universidades */}
          <section>
            <h2 className="text-2xl font-black text-primary mb-2">Universidades</h2>
            <p className="text-muted text-sm mb-8">Cada universidad tiene su propio foro con opiniones de estudiantes y egresados verificados.</p>
            {universities.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {universities.map(uni => {
                  const program = getUniversityCareerProgram(uni.id, career.id)
                  return (
                    <UniversityCard
                      key={uni.id}
                      university={uni}
                      careerId={career.id}
                      rating={program?.rating}
                    />
                  )
                })}
              </div>
            ) : (
              <p className="text-muted">Aún no tenemos universidades registradas para esta carrera.</p>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}

function UniversityCard({ university, careerId, rating }) {
  return (
    <Link
      to={`/carreras/${careerId}/${university.id}`}
      className="block bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-150"
    >
      <div className="relative h-32">
        {university.cardImage ? (
          <img src={university.cardImage} alt={university.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-surface-2">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7A8DA0" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="m21 15-5-5L5 21" />
            </svg>
          </div>
        )}
        <span className="absolute top-2.5 left-2.5 bg-white text-primary text-[11px] font-bold px-2 py-1 rounded-full shadow-sm">
          Rank #{university.rank}
        </span>
      </div>
      <div className="p-4">
        <h3 className="text-primary font-bold leading-snug mb-0.5">{university.name}</h3>
        <p className="text-muted text-sm mb-2">{university.city}</p>
        <p className="text-xs text-muted mb-2">
          Aceptación <span className="text-accent font-bold">{university.acceptance}%</span>
        </p>
        {rating && (
          <div className="flex items-center gap-1.5 text-xs text-muted pt-2 border-t border-gray-100">
            <span className="text-accent font-bold">{rating.average}</span>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="#C4892A" stroke="#C4892A" strokeWidth="1.5">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span className="text-green-600 font-semibold">{rating.total} opiniones</span>
          </div>
        )}
      </div>
    </Link>
  )
}

function TrendUpIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 7 12 12 15.5 14" />
    </svg>
  )
}

function CheckCircleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <polyline points="8.5 12 11 14.5 15.5 9.5" />
    </svg>
  )
}

function SmallCheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <polyline points="8.5 12 11 14.5 15.5 9.5" />
    </svg>
  )
}

function WarningCircleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <line x1="12" y1="8" x2="12" y2="13" />
      <circle cx="12" cy="16.5" r="0.6" fill="#DC2626" />
    </svg>
  )
}

function SmallWarningIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <line x1="12" y1="8" x2="12" y2="13" />
      <circle cx="12" cy="16.5" r="0.6" fill="#DC2626" />
    </svg>
  )
}
