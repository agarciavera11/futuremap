import { usePremium } from '../context/PremiumContext'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'

export default function PremiumGate({ children, featureName }) {
  const { isPremium } = usePremium()
  const { user } = useAuth()

  if (isPremium) return children

  return (
    <div className="relative">
      <div className="pointer-events-none opacity-40 blur-[1px] select-none">
        {children}
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl border border-gray-100 shadow-xl p-6 text-center max-w-xs mx-4">
          <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2z" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <p className="text-primary font-bold text-sm mb-1">{featureName}</p>
          <p className="text-muted text-xs mb-4">
            {user
              ? 'Función exclusiva del plan Premium'
              : 'Inicia sesión y activa Premium para acceder'}
          </p>
          <Link
            to="/premium"
            className="inline-block bg-accent text-white text-xs font-bold px-5 py-2.5 rounded-xl hover:bg-accent/90 transition-colors"
          >
            {user ? 'Desbloquear Premium' : 'Iniciar sesión para desbloquear'}
          </Link>
        </div>
      </div>
    </div>
  )
}
