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
    title: 'Análisis de Perfil',
    description:
      'Profundiza en tu personalidad, intereses y fortalezas cognitivas a través de nuestra evaluación psicométrica interactiva.',
  },
  {
    bg: '#C4892A',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="3" fill="white"/>
        <circle cx="12" cy="12" r="6.5" stroke="white" strokeWidth="1.6" fill="none"/>
        <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1" strokeDasharray="2.5 2" fill="none"/>
        <line x1="12" y1="2" x2="12" y2="4.5" stroke="white" strokeWidth="1.6" strokeLinecap="round"/>
        <line x1="12" y1="19.5" x2="12" y2="22" stroke="white" strokeWidth="1.6" strokeLinecap="round"/>
        <line x1="2" y1="12" x2="4.5" y2="12" stroke="white" strokeWidth="1.6" strokeLinecap="round"/>
        <line x1="19.5" y1="12" x2="22" y2="12" stroke="white" strokeWidth="1.6" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Descubre',
    description:
      'Recibe una lista personalizada de trayectorias profesionales que se alinean perfectamente con su perfil único y sus aspiraciones a largo plazo.',
  },
  {
    bg: '#0D2B45',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="13" width="4" height="8" rx="1" fill="white" fillOpacity="0.25" stroke="white" strokeWidth="1.6"/>
        <rect x="8" y="9" width="4" height="12" rx="1" fill="white" fillOpacity="0.25" stroke="white" strokeWidth="1.6"/>
        <rect x="14" y="5" width="4" height="16" rx="1" fill="white" fillOpacity="0.25" stroke="white" strokeWidth="1.6"/>
        <polyline points="4 11 10 7 16 3 22 1" stroke="white" strokeWidth="2"/>
        <polyline points="18 1 22 1 22 5" stroke="white" strokeWidth="2"/>
      </svg>
    ),
    title: 'Tendencias',
    description:
      'Explora datos reales del mercado, expectativas salariales y potencial de crecimiento futuro para cada sector recomendado.',
  },
]

export default function Features() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-primary mb-4 tracking-tight">
            Your Journey to Career Clarity
          </h2>
          <p className="text-muted text-lg max-w-lg mx-auto leading-relaxed">
            We transform complex psychological data into a simple, actionable roadmap
            for your professional success.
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
              <p className="text-muted text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
