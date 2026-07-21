import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import CareerImage from '../components/CareerImage'
import { CATEGORIES, CAREERS } from '../data/careers'
import { useBookmarks } from '../context/BookmarksContext'

const CATEGORY_ICONS = {
  tech: BulbIcon,
  social: HeartIcon,
  creative: PaletteIcon,
  business: BriefcaseIcon,
}

export default function Carreras() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('tech')

  const inCategory = activeCategory
    ? CAREERS.filter(c => c.category === activeCategory)
    : CAREERS

  const query = search.trim().toLowerCase()
  const filtered = query
    ? inCategory.filter(c =>
        c.name.toLowerCase().includes(query) || c.tagline.toLowerCase().includes(query)
      )
    : inCategory

  const activeCategoryLabel = CATEGORIES.find(c => c.id === activeCategory)?.label

  return (
    <div className="min-h-screen font-sans bg-surface flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-20 px-6">
        <div className="max-w-5xl mx-auto">

          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-4xl font-black text-primary tracking-tight mb-4">
              Encuentra tu profesión ideal en Ecuador
            </h1>
            <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed">
              Explora las mallas, el campo laboral y las experiencias de estudiantes reales
              filtrando por áreas del conocimiento.
            </p>
          </div>

          {/* Search bar */}
          <div className="flex items-center gap-2 bg-white rounded-full shadow-sm border border-gray-100 pl-5 pr-1.5 py-1.5 mb-6 max-w-2xl mx-auto">
            <SearchIcon />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Busca una carrera (ej: Diseño, Software, Derecho...)"
              className="flex-1 bg-transparent border-none outline-none text-sm text-primary placeholder:text-muted py-2"
            />
            <button className="bg-primary text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-primary/90 active:scale-95 transition-all duration-150">
              Buscar
            </button>
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {CATEGORIES.map(cat => {
              const Icon = CATEGORY_ICONS[cat.id]
              const active = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(active ? null : cat.id)}
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold border transition-colors duration-150 ${
                    active
                      ? 'bg-primary text-white border-primary'
                      : 'bg-white text-primary border-gray-200 hover:border-primary/40'
                  }`}
                >
                  <Icon active={active} />
                  {cat.label}
                </button>
              )
            })}
          </div>

          {/* Career grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {filtered.map(career => (
                <CareerCatalogCard key={career.id} career={career} />
              ))}
            </div>
          ) : (
            <p className="text-center text-muted py-12">
              No encontramos carreras que coincidan con tu búsqueda.
            </p>
          )}

          {/* Count */}
          <p className="text-center text-muted text-sm">
            Mostrando {filtered.length} de {inCategory.length} carreras
            {activeCategoryLabel ? ` en ${activeCategoryLabel}` : ''}
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}

function CareerCatalogCard({ career }) {
  const { isBookmarked, toggleBookmark } = useBookmarks()
  const saved = isBookmarked(career.id)

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
      <div className="h-36">
        <CareerImage career={career} />
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-primary font-bold text-lg mb-1.5 leading-snug">{career.name}</h3>
        <div className="flex items-center gap-1.5 text-muted text-xs font-medium mb-3">
          <BriefcaseSmallIcon />
          {career.salaryRange}
        </div>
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

function SearchIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#7A8DA0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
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

function BriefcaseSmallIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#7A8DA0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  )
}

function BulbIcon({ active }) {
  const color = active ? 'white' : '#0D2B45'
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
    </svg>
  )
}

function HeartIcon({ active }) {
  const color = active ? 'white' : '#0D2B45'
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
    </svg>
  )
}

function PaletteIcon({ active }) {
  const color = active ? 'white' : '#0D2B45'
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a10 10 0 1 0 0 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.2 0-.8.7-1.5 1.5-1.5H16a4 4 0 0 0 4-4c0-5.5-4.5-10-8-10z" />
      <circle cx="7.5" cy="11.5" r="1" fill={color} />
      <circle cx="9.5" cy="7.5" r="1" fill={color} />
      <circle cx="14.5" cy="7.5" r="1" fill={color} />
      <circle cx="16.5" cy="11.5" r="1" fill={color} />
    </svg>
  )
}

function BriefcaseIcon({ active }) {
  const color = active ? 'white' : '#0D2B45'
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  )
}
