import { CAREERS } from './careers'

export const ANSWERS_STORAGE_KEY = 'fm_test_answers'

function userResultsKey(userId) {
  return `fm_results_${userId}`
}

export function saveUserResults(userId, answers) {
  try {
    localStorage.setItem(userResultsKey(userId), JSON.stringify({
      answers,
      completedAt: new Date().toISOString(),
    }))
  } catch { /* ignore */ }
}

export function loadUserResults(userId) {
  try {
    const raw = localStorage.getItem(userResultsKey(userId))
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed.answers) && parsed.answers.length === questions.length && parsed.answers.every(v => typeof v === 'number')) {
      return parsed
    }
  } catch { /* ignore */ }
  return null
}

export function clearUserResults(userId) {
  try {
    localStorage.removeItem(userResultsKey(userId))
  } catch { /* ignore */ }
}

export const questions = [
  'Pasar horas buscando tutoriales, probando trucos o instalando programas para personalizar tu computadora, consola o teléfono y que funcionen exactamente como tú quieres.',
  'Encargarte de la estética de tus proyectos de clase: elegir las tipografías, los colores de las diapositivas, editar un video genial o hacer los dibujos y esquemas para las exposiciones.',
  'Preocuparte de inmediato si alguien se lastima, investigar en internet qué significa un síntoma médico o curar con paciencia las heridas de tu mascota cuando le pasa algo.',
  'Ser la persona del grupo a la que todos buscan para contarle sus secretos o desahogarse, o disfrutar explicándole un tema difícil de clase a un compañero que no lo entiende.',
  'Organizar la venta de comida, rifas o camisetas para el viaje de fin de curso, negociando con proveedores y pensando en cómo convencer a la gente para recaudar más dinero.',
  'Quedarte con la duda de cómo funciona algo (como un fenómeno natural o una tecnología) y pasar horas en internet o viendo videos de YouTube buscando el por qué detallado hasta entenderlo.',
  'Disfrutar escribiendo historias, hilos en redes sociales, participar en debates en clase defendiendo tus ideas con argumentos o aprender frases en otros idiomas solo por diversión.',
  'Detenerte a mirar cómo están construidos los edificios, interesarte por desarmar aparatos dañados en casa para ver sus piezas o intentar construir cosas físicas con tus propias manos.',
  'Resolver juegos de estrategia, acertijos lógicos o encontrar la manera de resolver un problema difícil de matemáticas o física separándolo paso a paso.',
  'Imaginar y dibujar mapas mentales creativos, combinar ropa con mucho estilo o darte cuenta enseguida si algo está chueco o mal diseñado visualmente en un cartel. .',
  'Notar al instante, solo con mirar a un amigo, si está triste, enojado o incómodo, y saber exactamente qué decirle para que se calme o se sienta mejor. ',
  'Leer un artículo largo de corrido, entender perfectamente de qué trataba sin tener que volver a leerlo y explicárselo a otra persona resumido con tus propias palabras. ',
  'Tener buen pulso para cosas delicadas como armar un set de Lego complejo, enhebrar una aguja, cambiar una pantalla o hacer manualidades sin dañar el material.',
  'Lograr que tus amigos o tu familia se pongan de acuerdo en un plan cuando nadie sabe qué hacer, o convencer a un profesor de cambiar la fecha de una tarea difícil. ',
  'Ser muy ordenado para clasificar cosas (como tus playlists, tus archivos en la computadora o tus apuntes) basándote en reglas lógicas que a ti te hacen sentido. ',
  'Hacer una lista detallada de lo que necesitas llevar a un viaje, repartir quién hace qué en un trabajo grupal y asegurarte de que todos cumplan a tiempo. ',
]

// Each entry maps a question (by index) to the profile dimension(s) it signals,
// weighted by how strongly it predicts that dimension.
export const questionWeights = [
  { logico: 1.0, tecnico: 0.3 },
  { creativo: 1.0 },
  { social: 1.0 },
  { social: 0.6, verbal: 0.6 },
  { verbal: 1.0 },
  { logico: 1.0 },
  { verbal: 1.0, creativo: 0.3 },
  { tecnico: 1.0 },
  { logico: 1.0 },
  { creativo: 1.0 },
  { social: 1.0 },
  { verbal: 0.7, social: 0.3 },
  { tecnico: 1.0, social: 0.3 },
  { verbal: 1.0 },
  { logico: 0.7, verbal: 0.3 },
  { verbal: 0.7, logico: 0.3 },
]

export const DIMENSIONS = [
  {
    id: 'logico',
    label: 'Lógico-Matemático',
    barColor: 'bg-primary',
    description: 'Tus respuestas indican una alta capacidad de razonamiento estructurado y de toma de decisiones basada en datos. Te desenvuelves especialmente bien en entornos donde la lógica dicta el camino a seguir.',
  },
  {
    id: 'creativo',
    label: 'Creativo-Artístico',
    barColor: 'bg-accent',
    description: 'Piensas de forma visual y disfrutas transformar ideas abstractas en algo estético y tangible. Tienes un ojo entrenado para el detalle, el color y la composición.',
  },
  {
    id: 'social',
    label: 'Social-Humanístico',
    barColor: 'bg-primary/60',
    description: 'Conectas fácilmente con las emociones de los demás y sientes una motivación genuina por cuidar, escuchar y apoyar a quienes te rodean.',
  },
  {
    id: 'tecnico',
    label: 'Técnico-Manual',
    barColor: 'bg-accent/60',
    description: 'Disfrutas entender cómo funcionan las cosas por dentro y prefieres aprender haciendo. Tienes buena coordinación y paciencia para el trabajo práctico y detallado.',
  },
  {
    id: 'verbal',
    label: 'Verbal-Persuasivo',
    barColor: 'bg-primary/35',
    description: 'Te expresas con claridad, argumentas con seguridad y sabes cómo convencer a otros. Tienes facilidad para organizar ideas y liderar conversaciones difíciles.',
  },
]

export function computeDimensionScores(answers) {
  const totals = Object.fromEntries(DIMENSIONS.map(d => [d.id, { raw: 0, max: 0 }]))

  questionWeights.forEach((weights, qi) => {
    const value = answers[qi] ?? 0
    Object.entries(weights).forEach(([dimId, w]) => {
      totals[dimId].raw += w * value
      totals[dimId].max += w * 3
    })
  })

  return DIMENSIONS.map(d => {
    const { raw, max } = totals[d.id]
    const rawPct = max > 0 ? (raw / max) * 100 : 0
    return { ...d, pct: Math.min(97, Math.max(8, Math.round(rawPct))) }
  })
}

export function topDimensions(dimensionScores, count = 2) {
  return [...dimensionScores].sort((a, b) => b.pct - a.pct).slice(0, count)
}

export function rankCareers(dimensionScores) {
  const pctById = Object.fromEntries(dimensionScores.map(d => [d.id, d.pct]))

  return CAREERS.map(career => {
    const entries = Object.entries(career.weights)
    const weightSum = entries.reduce((sum, [, w]) => sum + w, 0)
    const scoreSum = entries.reduce((sum, [dimId, w]) => sum + w * (pctById[dimId] ?? 0), 0)
    return { ...career, match: Math.round(scoreSum / weightSum) }
  }).sort((a, b) => b.match - a.match)
}
