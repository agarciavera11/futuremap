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
    title: 'Profile Analysis',
    description:
      'Deep dive into your personality, interests, and cognitive strengths through our interactive psychometric assessment.',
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
    title: 'Discovery',
    description:
      'Receive a curated list of career paths that align perfectly with your unique profile and long-term aspirations.',
  },
  {
    bg: '#0D2B45',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
        <polyline points="16 7 22 7 22 13"/>
      </svg>
    ),
    title: 'Trends',
    description:
      'Explore real-world market data, salary expectations, and future growth potential for each recommended field.',
  },
  {
    bg: '#C4892A',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3"  y="13" width="4" height="8" rx="1" fill="white" fillOpacity="0.25"/>
        <rect x="9"  y="8"  width="4" height="13" rx="1" fill="white" fillOpacity="0.25"/>
        <rect x="15" y="4"  width="4" height="17" rx="1" fill="white" fillOpacity="0.25"/>
        <line x1="2" y1="21" x2="22" y2="21"/>
      </svg>
    ),
    title: 'Roadmap',
    description:
      'Get a step-by-step educational plan, university suggestions, and skill-building milestones for your path.',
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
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
