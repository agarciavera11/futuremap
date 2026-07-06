import { Link } from 'react-router-dom'

export default function CTA() {
  return (
    <section className="bg-surface py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">

          <div className="max-w-lg">
            <h2 className="text-4xl font-black text-primary leading-tight mb-4 tracking-tight">
              ¿Listo para definir tu futuro?
            </h2>
            <p className="text-muted text-lg leading-relaxed">
              Únete a miles de estudiantes que ya encontraron su camino profesional ideal.
              Comienza tu recorrido hoy con nuestra evaluación vocacional experta.
            </p>
          </div>

          <div className="flex-shrink-0">
            <Link to="/test" className="inline-block bg-primary text-white font-bold px-10 py-5 rounded-2xl text-lg hover:bg-primary/90 active:scale-95 transition-all duration-150 shadow-xl shadow-primary/25 whitespace-nowrap">
              Empieza el Test Gratis
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
