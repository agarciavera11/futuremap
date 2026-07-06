export default function CareerImage({ career }) {
  if (career.image) {
    return <img src={career.image} alt={career.name} className="w-full h-full object-cover" />
  }

  return (
    <div className="w-full h-full flex items-center justify-center bg-surface-2">
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#7A8DA0" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </svg>
    </div>
  )
}
