import { UNIVERSITIES } from '../data/universities'

const uniquePrograms = new Set()
UNIVERSITIES.forEach(u => {
  Object.keys(u.offerings || {}).forEach(p => uniquePrograms.add(p))
})

const stats = [
  { value: '98%',   label: 'Satisfacción Estudiantil' },
  { value: '1.2M',  label: 'Tests Completados' },
  { value: `${UNIVERSITIES.length}+`, label: 'Instituciones Asociadas' },
  { value: `${uniquePrograms.size}+`,  label: 'Programas Disponibles' },
]

export default function Stats() {
  return (
    <section className="bg-primary py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-4">
          {stats.map(s => (
            <div key={s.label} className="text-center">
              <p className="text-accent text-4xl lg:text-5xl font-black mb-2 tracking-tight">
                {s.value}
              </p>
              <p className="text-white/60 text-sm font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
