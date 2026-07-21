import { useState } from 'react'
import { Link } from 'react-router-dom'
import { usePremium } from '../context/PremiumContext'
import { PLANS } from '../data/plans'

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5"/>
    </svg>
  )
}

function XIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6L6 18M6 6l12 12"/>
    </svg>
  )
}

function StarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2z"/>
    </svg>
  )
}

export default function Premium() {
  const { isPremium, activatePremium } = usePremium()
  const [billing, setBilling] = useState('monthly')
  const [showCheckout, setShowCheckout] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [success, setSuccess] = useState(false)

  const handlePurchase = () => {
    setProcessing(true)
    setTimeout(() => {
      setProcessing(false)
      setSuccess(true)
      activatePremium()
      setTimeout(() => { setSuccess(false); setShowCheckout(false) }, 2000)
    }, 1500)
  }

  if (isPremium && !showCheckout) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center px-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-10 text-center max-w-md">
          <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-5 text-accent">
            <StarIcon />
          </div>
          <h1 className="text-2xl font-black text-primary mb-3">Ya eres Premium</h1>
          <p className="text-muted text-sm mb-6">
            Tienes acceso ilimitado a todas las funciones de FutureMap.
          </p>
          <Link
            to="/"
            className="inline-block bg-primary text-white text-sm font-bold px-6 py-3 rounded-xl hover:bg-primary/90 transition-colors"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <div className="bg-primary pt-24 pb-16 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <span className="inline-flex items-center gap-1.5 bg-accent/20 text-accent text-xs font-bold px-3 py-1 rounded-full mb-4">
            <StarIcon /> Premium
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3">
            Desbloquea todo tu potencial
          </h1>
          <p className="text-white/60 text-sm max-w-lg mx-auto">
            Compara carreras, genera reportes detallados y accede a benchmarks exclusivos para tomar la mejor decisión.
          </p>
        </div>
      </div>

      {/* Billing toggle */}
      <div className="flex justify-center mt-8 mb-2">
        <div className="bg-white rounded-xl border border-gray-100 p-1 flex gap-1">
          <button
            onClick={() => setBilling('monthly')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${billing === 'monthly' ? 'bg-primary text-white' : 'text-muted hover:text-primary'}`}
          >
            Mensual
          </button>
          <button
            onClick={() => setBilling('yearly')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${billing === 'yearly' ? 'bg-primary text-white' : 'text-muted hover:text-primary'}`}
          >
            Anual <span className="text-accent">-33%</span>
          </button>
        </div>
      </div>

      {/* Plans */}
      <div className="max-w-4xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Free */}
        <div className="bg-white rounded-2xl border border-gray-100 p-8">
          <h3 className="text-lg font-black text-primary mb-1">Gratuito</h3>
          <p className="text-muted text-sm mb-5">Para explorar FutureMap</p>
          <p className="text-4xl font-black text-primary mb-6">$0</p>
          <ul className="space-y-3 mb-8">
            {PLANS.free.features.map((f, i) => (
              <li key={i} className="flex items-start gap-2.5">
                {f.included ? <CheckIcon /> : <XIcon />}
                <span className={`text-sm ${f.included ? 'text-primary' : 'text-muted/50'}`}>{f.text}</span>
              </li>
            ))}
          </ul>
          <Link
            to="/test"
            className="block w-full border border-gray-200 rounded-xl py-3 text-sm font-bold text-primary text-center hover:bg-surface transition-colors"
          >
            Empezar gratis
          </Link>
        </div>

        {/* Premium */}
        <div className="bg-white rounded-2xl border-2 border-accent p-8 relative">
          <span className="absolute -top-3 right-6 bg-accent text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            Popular
          </span>
          <h3 className="text-lg font-black text-primary mb-1">Premium</h3>
          <p className="text-muted text-sm mb-5">Para decidir con confianza</p>
          <p className="text-4xl font-black text-primary mb-1">
            ${billing === 'monthly' ? PLANS.premium.price : PLANS.premium.yearlyPrice}
          </p>
          <p className="text-muted text-xs mb-6">
            por {billing === 'monthly' ? 'mes' : 'año'}
            {billing === 'yearly' && (
              <span className="text-accent font-semibold ml-2">
                Ahorras ${(PLANS.premium.price * 12 - PLANS.premium.yearlyPrice).toFixed(2)}/año
              </span>
            )}
          </p>
          <ul className="space-y-3 mb-8">
            {PLANS.premium.features.map((f, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckIcon />
                <span className="text-sm text-primary">{f.text}</span>
              </li>
            ))}
          </ul>
          <button
            onClick={() => setShowCheckout(true)}
            className="block w-full bg-accent text-white rounded-xl py-3 text-sm font-bold text-center hover:bg-accent/90 transition-colors"
          >
            {billing === 'monthly' ? 'Suscribirme mensual' : `Suscribirme anual — $${PLANS.premium.yearlyPrice}`}
          </button>
        </div>
      </div>

      {/* Checkout modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full">
            {success ? (
              <div className="text-center py-4">
                <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
                </div>
                <p className="text-green-700 font-bold text-lg">¡Bienvenido a Premium!</p>
                <p className="text-green-600/70 text-sm mt-1">Tu acceso ya está activo.</p>
              </div>
            ) : (
              <>
                <h3 className="text-lg font-black text-primary mb-1">Resumen de compra</h3>
                <p className="text-muted text-sm mb-5">
                  Plan Premium — {billing === 'monthly' ? `$${PLANS.premium.price}/mes` : `$${PLANS.premium.yearlyPrice}/año`}
                </p>
                <div className="bg-surface rounded-xl p-4 mb-5">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted">Plan</span>
                    <span className="font-semibold text-primary">Premium</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Total</span>
                    <span className="font-bold text-primary">
                      ${billing === 'monthly' ? PLANS.premium.price : PLANS.premium.yearlyPrice}
                    </span>
                  </div>
                </div>
                <div className="space-y-3 mb-6">
                  <input
                    type="email"
                    placeholder="Correo electrónico"
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-primary placeholder:text-muted/50 focus:outline-none focus:border-primary/30"
                  />
                  <input
                    type="text"
                    placeholder="Número de tarjeta"
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-primary placeholder:text-muted/50 focus:outline-none focus:border-primary/30"
                  />
                  <div className="flex gap-3">
                    <input
                      type="text"
                      placeholder="MM/AA"
                      className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-primary placeholder:text-muted/50 focus:outline-none focus:border-primary/30"
                    />
                    <input
                      type="text"
                      placeholder="CVV"
                      className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-primary placeholder:text-muted/50 focus:outline-none focus:border-primary/30"
                    />
                  </div>
                </div>
                <button
                  onClick={handlePurchase}
                  disabled={processing}
                  className="w-full bg-accent text-white rounded-xl py-3 text-sm font-bold hover:bg-accent/90 transition-colors disabled:opacity-60"
                >
                  {processing ? 'Procesando...' : 'Confirmar pago'}
                </button>
                <button
                  onClick={() => setShowCheckout(false)}
                  className="w-full text-muted text-xs text-center mt-3 hover:text-primary transition-colors"
                >
                  Cancelar
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
