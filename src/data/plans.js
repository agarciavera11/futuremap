export const PLANS = {
  free: {
    id: 'free',
    name: 'Gratuito',
    price: 0,
    period: null,
    features: [
      { text: 'Test vocacional con 6 dimensiones', included: true },
      { text: 'Hasta 3 universidades guardadas', included: true },
      { text: 'Resultados básicos por carrera', included: true },
      { text: 'Acceso al foro de testimonios (lectura)', included: true },
      { text: 'Comparar carreras lado a lado', included: false },
      { text: 'Reporte detallado en PDF', included: false },
      { text: 'Publicar testimonios verificados', included: false },
      { text: 'Benchmarks por dimensión', included: false },
    ],
  },
  premium: {
    id: 'premium',
    name: 'Premium',
    price: 39.99,
    paymentType: 'one-time',
    access: 'lifetime',
    features: [
      { text: 'Todo lo del plan Gratuito', included: true },
      { text: 'Universidades guardadas ilimitadas', included: true },
      { text: 'Comparar carreras lado a lado', included: true },
      { text: 'Reporte detallado en PDF descargable', included: true },
      { text: 'Publicar testimonios verificados', included: true },
      { text: 'Benchmarks detallados por dimensión', included: true },
      { text: 'Soporte prioritario', included: true },
    ],
  },
}
