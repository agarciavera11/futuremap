import { Link } from 'react-router-dom'

const features = [
  {
    bg: '#1A5276',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="8" r="3" fill="white" fillOpacity="0.25" stroke="white" strokeWidth="1.8"/>
        <path d="M7 14c0-2.2 1.8-4 4-4s4 1.8 4 4" fill="none"/>
        <circle cx="11" cy="11" r="9" stroke="white" strokeWidth="1.8" fill="none"/>
        <line x1="18.5" y1="18.5" x2="21" y2="21" strokeWidth="2.2"/>
      </svg>
    ),
    title: 'Test Vocacional',
    description:
      'Evaluación psicométrica de 16 preguntas que mide 5 dimensiones de tu personalidad: lógico, creativo, social, técnico y verbal.',
    link: '/test',
    linkText: 'Hacer el test',
  },
  {
    bg: '#2F6F5E',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" fill="white" fillOpacity="0.2" stroke="white"/>
      </svg>
    ),
    title: 'Guarda Carreras',
    description:
      'Guarda las carreras y universidades que te interesan en tu lista personal. Accede rápido a ellas cuando las necesites.',
    link: '/carreras',
    linkText: 'Explorar carreras',
  },
  {
    bg: '#C4892A',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="13" width="4" height="8" rx="1" fill="white" fillOpacity="0.25" stroke="white" strokeWidth="1.6"/>
        <rect x="8" y="9" width="4" height="12" rx="1" fill="white" fillOpacity="0.25" stroke="white" strokeWidth="1.6"/>
        <rect x="14" y="5" width="4" height="16" rx="1" fill="white" fillOpacity="0.25" stroke="white" strokeWidth="1.6"/>
        <polyline points="4 11 10 7 16 3 22 1" stroke="white" strokeWidth="2"/>
        <polyline points="18 1 22 1 22 5" stroke="white" strokeWidth="2"/>
      </svg>
    ),
    title: 'Tendencias Laborales',
    description:
      'Explora datos reales del mercado: demanda, crecimiento salarial y proyección profesional para cada carrera.',
    link: '/carreras',
    linkText: 'Ver tendencias',
  },
  {
    bg: '#7A4FA0',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" fill="white" fillOpacity="0.2" stroke="white"/>
        <rect x="14" y="3" width="7" height="7" rx="1" fill="white" fillOpacity="0.2" stroke="white"/>
        <rect x="3" y="14" width="7" height="7" rx="1" fill="white" fillOpacity="0.2" stroke="white"/>
        <path d="M17.5 14v7M14 17.5h7" stroke="white" strokeWidth="1.8"/>
      </svg>
    ),
    title: 'Comparador de Carreras',
    description:
      'Compara dos carreras lado a lado: perfil de afinidad, salario, demanda y habilidades requeridas.',
    link: '/comparador',
    linkText: 'Comparar carreras',
  },
  {
    bg: '#0D2B45',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" fill="white" fillOpacity="0.15" stroke="white"/>
      </svg>
    ),
    title: 'Foro de Testimonios',
    description:
      'Lee reseñas verificadas de estudiantes y egresados. Filtra por universidad, ordena por valoración y deja el tuyo.',
    link: '/carreras',
    linkText: 'Ver testimonios',
  },
  {
    bg: '#8B2252',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2z" fill="white" fillOpacity="0.2" stroke="white"/>
      </svg>
    ),
    title: 'Plan Premium',
    description:
      'Desbloquea bookmarks ilimitados, comparador, reporte PDF descargable y benchmarks detallados por dimensión.',
    link: '/premium',
    linkText: 'Ver planes',
  },
]

export default function Features() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-primary mb-4 tracking-tight">
            Todo lo que necesitas para elegir tu carrera
          </h2>
          <p className="text-muted text-lg max-w-lg mx-auto leading-relaxed">
            Herramientas basadas en datos para que tomes la mejor decisión
            para tu futuro profesional.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map(f => (
            <div key={f.title} className="flex flex-col">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 shadow-md"
                style={{ backgroundColor: f.bg }}
              >
                {f.icon}
              </div>
              <h3 className="text-primary font-bold text-lg mb-3">{f.title}</h3>
              <p className="text-muted text-sm leading-relaxed mb-4">{f.description}</p>
              {f.link && (
                <Link to={f.link} className="text-primary text-sm font-semibold hover:underline mt-auto">
                  {f.linkText} →
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
