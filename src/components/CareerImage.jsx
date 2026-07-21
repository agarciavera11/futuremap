import { getCareerGradient, getCareerIcon } from '../utils/placeholders'

export default function CareerImage({ career }) {
  if (career.image) {
    return <img src={career.image} alt={career.name} className="w-full h-full object-cover" />
  }

  const gradient = getCareerGradient(career.id)
  const icon = getCareerIcon(career.id)

  return (
    <div
      className="w-full h-full flex items-center justify-center"
      style={{ background: gradient }}
    >
      <span className="text-4xl opacity-80">{icon}</span>
    </div>
  )
}
