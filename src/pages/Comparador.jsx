import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import CareerImage from '../components/CareerImage'
import PremiumGate from '../components/PremiumGate'
import { CAREERS } from '../data/careers'

function CompareContent() {
  const [left, setLeft] = useState(CAREERS[0].id)
  const [right, setRight] = useState(CAREERS[1].id)

  const c1 = CAREERS.find(c => c.id === left)
  const c2 = CAREERS.find(c => c.id === right)

  const dims = ['logico', 'social', 'tecnico', 'creativo', 'verbal']
  const dimLabels = { logico: 'Lógico', social: 'Social', tecnico: 'Técnico', creativo: 'Creativo', verbal: 'Verbal' }

  return (
    <div className="max-w-5xl mx-auto">
      {/* Selectors */}
      <div className="grid grid-cols-2 gap-4 mb-10">
        <div>
          <label className="text-xs font-bold text-muted uppercase tracking-wider mb-1.5 block">Carrera 1</label>
          <select
            value={left}
            onChange={e => setLeft(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-primary bg-white focus:outline-none focus:border-primary/30"
          >
            {CAREERS.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-bold text-muted uppercase tracking-wider mb-1.5 block">Carrera 2</label>
          <select
            value={right}
            onChange={e => setRight(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-primary bg-white focus:outline-none focus:border-primary/30"
          >
            {CAREERS.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
      </div>

      {/* Comparison table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {/* Header row */}
        <div className="grid grid-cols-3 border-b border-gray-100">
          <div className="p-4" />
          {[c1, c2].map(c => (
            <div key={c.id} className="p-5 text-center">
              <div className="h-32 rounded-xl overflow-hidden mb-3">
                <CareerImage career={c} />
              </div>
              <h3 className="font-bold text-primary text-sm">{c.name}</h3>
              <p className="text-muted text-xs mt-0.5">{c.salaryRange}</p>
            </div>
          ))}
        </div>

        {/* Rows */}
        {[
          { label: 'Demanda', render: c => <span className={`text-xs font-bold ${c.demand === 'Alta Demanda' ? 'text-green-600' : 'text-amber-500'}`}>{c.demand}</span> },
          { label: 'Crecimiento', render: c => <span className="text-xs font-semibold text-primary">{c.growth}</span> },
          { label: 'Categoría', render: c => <span className="text-xs text-muted">{c.category}</span> },
          ...dims.map(dim => ({
            label: dimLabels[dim],
            render: c => {
              const val = Math.round((c.weights[dim] || 0) * 100)
              return (
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-surface-2 rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: `${val}%` }} />
                  </div>
                  <span className="text-xs font-semibold text-primary w-8 text-right">{val}%</span>
                </div>
              )
            },
          })),
          { label: 'Habilidades clave', render: c => (
            <div className="flex flex-wrap gap-1">
              {c.skills.slice(0, 4).map(s => (
                <span key={s} className="bg-surface text-muted text-[10px] px-2 py-0.5 rounded-full">{s}</span>
              ))}
            </div>
          )},
        ].map((row, i) => (
          <div key={i} className={`grid grid-cols-3 ${i % 2 === 0 ? 'bg-surface/40' : ''}`}>
            <div className="p-4 flex items-center">
              <span className="text-xs font-bold text-primary">{row.label}</span>
            </div>
            <div className="p-4 flex items-center justify-center">{row.render(c1)}</div>
            <div className="p-4 flex items-center justify-center">{row.render(c2)}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Comparador() {
  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-20 px-6">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black text-primary mb-2">Comparador de Carreras</h1>
          <p className="text-muted text-sm">Elige dos carreras y compara perfil, salario, demanda y habilidades lado a lado.</p>
        </div>
        <PremiumGate featureName="Comparador de carreras">
          <CompareContent />
        </PremiumGate>
      </main>
      <Footer />
    </div>
  )
}
