const CAREER_GRADIENTS = {
  software:    ['#1A5276', '#2F6F5E'],
  diseno:      ['#7A4FA0', '#C4892A'],
  medicina:    ['#2F6F5E', '#1A5276'],
  derecho:     ['#0D2B45', '#1A5276'],
  mecatronica: ['#C4892A', '#8B2252'],
  civil:       ['#1A5276', '#0D2B45'],
  economia:    ['#0D2B45', '#7A4FA0'],
  psicologia:  ['#8B2252', '#2F6F5E'],
  arquitectura:['#C4892A', '#1A5276'],
  enfermeria:  ['#2F6F5E', '#8B2252'],
  comunicacion:['#7A4FA0', '#C4892A'],
  educacion:   ['#1A5276', '#C4892A'],
  biologia:    ['#2F6F5E', '#0D2B45'],
  quimica:     ['#0D2B45', '#2F6F5E'],
  Contabilidad:['#0D2B45', '#C4892A'],
  marketing:   ['#8B2252', '#7A4FA0'],
}

const UNIVERSITY_COLORS = {
  espol:   '#1A5276',
  uees:    '#8B2252',
  ug:      '#2F6F5E',
  ucsg:    '#0D2B45',
  ecotec:  '#C4892A',
  usfq:    '#1A5276',
  epn:     '#0D2B45',
  uide:    '#7A4FA0',
  uta:     '#2F6F5E',
  uea:     '#C4892A',
  uajms:   '#1A5276',
  cuba:    '#8B2252',
}

export function getCareerGradient(careerId) {
  const pair = CAREER_GRADIENTS[careerId] || ['#1A5276', '#0D2B45']
  return `linear-gradient(135deg, ${pair[0]}, ${pair[1]})`
}

export function getCareerIcon(careerId) {
  const icons = {
    software: '💻',
    diseno: '🎨',
    medicina: '🏥',
    derecho: '⚖️',
    mecatronica: '⚙️',
    civil: '🏗️',
    economia: '📊',
    psicologia: '🧠',
    arquitectura: '🏛️',
    enfermeria: '🩺',
    comunicacion: '📡',
    educacion: '📚',
    biologia: '🧬',
    quimica: '⚗️',
    Contabilidad: '📑',
    marketing: '📢',
  }
  return icons[careerId] || '🎓'
}

export function getUniversityColor(universityId) {
  return UNIVERSITY_COLORS[universityId] || '#0D2B45'
}

export function getInitials(name) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase()
}
