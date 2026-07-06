import softwareBanner    from '../assets/IngSoftwareBanner.jfif'
import mecatronicaBanner from '../assets/IngMecatronicaBanner.jfif'
import medicinaBanner    from '../assets/MedicinaGeneralBanner.jfif'
import disenoBanner      from '../assets/DisenoGraficoBanner.jpg'
import derechoBanner     from '../assets/DerechoBanner.jpg'

export const CATEGORIES = [
  { id: 'tech',     label: 'Innovación y Tecnología' },
  { id: 'social',   label: 'Social, Salud y Educación' },
  { id: 'creative', label: 'Creatividad, Arte y Comunicación' },
  { id: 'business', label: 'Gestión y Negocios' },
]

export const CAREERS = [
  {
    id: 'software',
    name: 'Ingeniería de Software',
    category: 'tech',
    salaryRange: '$900 - $2.800 / mes',
    tagline: 'Diseña y construye sistemas digitales complejos, ideal para tu razonamiento lógico y tu interés por la tecnología.',
    heroTagline: 'Diseñando el futuro a través del código y la resolución sistemática de problemas.',
    demand: 'Alta Demanda',
    growth: '+22% crecimiento anual',
    image: softwareBanner,
    weights: { logico: 1.0, tecnico: 0.4, creativo: 0.2, verbal: 0.15, social: 0.1 },
    description: [
      'La ingeniería de software es la aplicación sistemática de los principios de la ingeniería al desarrollo de software. Comprende el diseño, desarrollo, mantenimiento, pruebas y evaluación del software informático para que funcione de la mejor manera posible.',
      'Como ingeniero de software, no solo te dedicarás a programar, sino que resolverás problemas complejos, construirás sistemas escalables y colaborarás con equipos multidisciplinarios para crear herramientas que impacten a millones de personas. Desde soluciones bancarias hasta aplicaciones móviles, los ingenieros de software son los arquitectos de la era digital.',
    ],
    skills: ['Arquitectura de Sistemas', 'Diseño de Algoritmos', 'Cloud Computing', 'Ciberseguridad', 'Machine Learning', 'Principios de UX', 'Metodologías Ágiles'],
    dailyLife: [
      { time: '09:00 AM', title: 'Reunión Diaria / Revisión de Sprint' },
      { time: '10:30 AM', title: 'Trabajo enfocado: Desarrollo de Funcionalidades' },
      { time: '02:00 PM', title: 'Revisión de Código y Sincronización de Arquitectura' },
    ],
    pros: [
      { title: 'Alta Autonomía Creativa', text: 'Diseñas sistemas desde cero y ves cómo tu lógica se convierte en aplicaciones funcionales.' },
      { title: 'Oportunidades Remotas Globales', text: 'Trabaja desde cualquier lugar con una conexión estable para empresas de todo el mundo.' },
      { title: 'Aprendizaje Constante', text: 'El campo evoluciona rápido, así que tu mente siempre se mantiene afilada con nuevos paradigmas.' },
    ],
    cons: [
      { title: 'Estilo de Vida Sedentario', text: 'Muchas horas frente a pantallas pueden generar fatiga física y cansancio visual.' },
      { title: 'Síndrome del Impostor', text: 'La innovación constante te hace sentir principiante frecuentemente ante nuevas tecnologías.' },
      { title: 'Agotamiento Mental', text: 'Resolver problemas todo el día puede ser desgastante, especialmente con errores "invisibles".' },
    ],
  },
  {
    id: 'diseno',
    name: 'Diseño Gráfico',
    category: 'creative',
    salaryRange: '$600 - $1.800 / mes',
    tagline: 'Comunica ideas a través de la imagen: identidad visual, tipografía y color al servicio de la creatividad.',
    heroTagline: 'Dando forma a ideas y emociones a través del color, la tipografía y la imagen.',
    demand: 'Demanda Media',
    growth: '+9% crecimiento anual',
    image: disenoBanner,
    weights: { creativo: 1.0, logico: 0.25, verbal: 0.2, social: 0.15, tecnico: 0.1 },
    description: [
      'El diseño gráfico combina creatividad y estrategia para comunicar mensajes de forma visual. Un diseñador gráfico trabaja con tipografía, color, composición e imagen para construir identidades de marca, campañas publicitarias y experiencias digitales memorables.',
      'Más allá de "hacer que las cosas se vean bien", el diseño gráfico resuelve problemas de comunicación: cómo captar la atención, transmitir confianza o simplificar información compleja. Los diseñadores de hoy trabajan de la mano con equipos de marketing, desarrollo y negocio para dar vida a marcas completas.',
    ],
    skills: ['Identidad de Marca', 'Tipografía', 'Ilustración Digital', 'UI/UX', 'Adobe Creative Suite', 'Motion Graphics', 'Fotografía'],
    dailyLife: [
      { time: '09:00 AM', title: 'Revisión de Briefs y Retroalimentación de Clientes' },
      { time: '11:00 AM', title: 'Producción: Bocetos y Piezas Visuales' },
      { time: '03:30 PM', title: 'Presentación de Propuestas al Equipo Creativo' },
    ],
    pros: [
      { title: 'Expresión Creativa Constante', text: 'Cada proyecto es un lienzo nuevo para experimentar con estilos e ideas.' },
      { title: 'Demanda en Todas las Industrias', text: 'Desde startups hasta bancos, toda marca necesita comunicación visual.' },
      { title: 'Portafolio Tangible', text: 'Tu trabajo se convierte en piezas visibles que puedes mostrar con orgullo.' },
    ],
    cons: [
      { title: 'Subjetividad del Cliente', text: 'El "buen diseño" a veces se mide por gustos personales más que por criterio técnico.' },
      { title: 'Plazos Ajustados', text: 'Las campañas y lanzamientos suelen exigir entregas rápidas bajo presión.' },
      { title: 'Ediciones Interminables', text: 'Los ciclos de revisión pueden alargar proyectos que parecían simples.' },
    ],
  },
  {
    id: 'medicina',
    name: 'Medicina General',
    category: 'social',
    salaryRange: '$1.200 - $3.500 / mes',
    tagline: 'Diagnostica, cuida y acompaña a las personas, combinando conocimiento técnico con vocación de servicio.',
    heroTagline: 'Cuidando vidas con conocimiento científico y vocación de servicio.',
    demand: 'Alta Demanda',
    growth: '+14% crecimiento anual',
    image: medicinaBanner,
    weights: { social: 1.0, tecnico: 0.5, logico: 0.4, verbal: 0.2, creativo: 0.1 },
    description: [
      'La medicina general forma profesionales capaces de diagnosticar, tratar y prevenir enfermedades en pacientes de todas las edades. Es una carrera exigente que combina ciencia, ética y una enorme responsabilidad humana.',
      'Un médico general es frecuentemente el primer contacto de un paciente con el sistema de salud: escucha, examina, diagnostica y decide si un caso requiere un especialista. Más allá del conocimiento clínico, la medicina exige empatía, paciencia y la capacidad de mantener la calma en situaciones de alta presión.',
    ],
    skills: ['Diagnóstico Clínico', 'Anatomía y Fisiología', 'Farmacología', 'Atención de Urgencias', 'Comunicación con Pacientes', 'Bioética', 'Trabajo en Equipo'],
    dailyLife: [
      { time: '07:00 AM', title: 'Ronda de Visitas y Revisión de Pacientes' },
      { time: '10:00 AM', title: 'Consultas y Diagnósticos' },
      { time: '04:00 PM', title: 'Actualización de Historias Clínicas y Casos' },
    ],
    pros: [
      { title: 'Impacto Real en Vidas', text: 'Cada diagnóstico y tratamiento puede cambiar el curso de la vida de una persona.' },
      { title: 'Estabilidad Laboral', text: 'La demanda de profesionales de la salud se mantiene alta en cualquier contexto económico.' },
      { title: 'Aprendizaje de por Vida', text: 'La medicina evoluciona constantemente, lo que mantiene tu formación siempre activa.' },
    ],
    cons: [
      { title: 'Jornadas Extensas', text: 'Guardias y turnos largos son comunes, especialmente en los primeros años de práctica.' },
      { title: 'Alta Carga Emocional', text: 'Enfrentar el sufrimiento y la pérdida de pacientes exige una fortaleza emocional constante.' },
      { title: 'Formación Prolongada', text: 'La carrera y las especializaciones requieren muchos años de estudio antes de ejercer con autonomía.' },
    ],
  },
  {
    id: 'mecatronica',
    name: 'Ingeniería Mecatrónica',
    category: 'tech',
    salaryRange: '$900 - $2.600 / mes',
    tagline: 'Combina mecánica, electrónica y lógica para diseñar máquinas y sistemas automatizados.',
    heroTagline: 'Fusionando mecánica, electrónica y software para crear máquinas inteligentes.',
    demand: 'Demanda Media',
    growth: '+17% crecimiento anual',
    image: mecatronicaBanner,
    weights: { tecnico: 1.0, logico: 0.8, creativo: 0.2, social: 0.1, verbal: 0.1 },
    description: [
      'La ingeniería mecatrónica combina mecánica, electrónica, control automático e informática para diseñar sistemas y máquinas inteligentes. Desde brazos robóticos industriales hasta drones y vehículos autónomos, esta carrera está en el centro de la automatización moderna.',
      'Un ingeniero mecatrónico diseña, programa y da mantenimiento a sistemas que combinan hardware físico con lógica de control. Es una disciplina altamente práctica, donde la teoría se pone a prueba constantemente en el taller o el laboratorio.',
    ],
    skills: ['Robótica', 'Sistemas de Control', 'Programación de PLC', 'Diseño CAD', 'Electrónica Digital', 'Automatización Industrial', 'Internet de las Cosas'],
    dailyLife: [
      { time: '08:00 AM', title: 'Revisión de Planos y Especificaciones Técnicas' },
      { time: '11:00 AM', title: 'Pruebas y Calibración de Prototipos' },
      { time: '03:00 PM', title: 'Programación de Sistemas de Control' },
    ],
    pros: [
      { title: 'Trabajo Multidisciplinario', text: 'Combinas mecánica, electrónica y software en un mismo proyecto, sin aburrirte nunca.' },
      { title: 'Alta Empleabilidad Industrial', text: 'Las fábricas y plantas de manufactura buscan constantemente este perfil.' },
      { title: 'Ver tus Diseños Cobrar Vida', text: 'Pasas de un plano digital a una máquina física funcionando frente a ti.' },
    ],
    cons: [
      { title: 'Inversión en Equipos', text: 'Herramientas, sensores y prototipos pueden ser costosos y difíciles de conseguir.' },
      { title: 'Curva de Aprendizaje Amplia', text: 'Dominar tres disciplinas a la vez exige mucho más tiempo de estudio.' },
      { title: 'Trabajo en Planta', text: 'Algunas funciones requieren presencia física en fábricas, no todo es remoto.' },
    ],
  },
  {
    id: 'derecho',
    name: 'Derecho',
    category: 'business',
    salaryRange: '$700 - $2.200 / mes',
    tagline: 'Argumenta, negocia y defiende causas, aplicando razonamiento verbal y sentido de la justicia.',
    heroTagline: 'Defendiendo causas y construyendo justicia a través de la palabra y la ley.',
    demand: 'Demanda Media',
    growth: '+8% crecimiento anual',
    image: derechoBanner,
    weights: { verbal: 1.0, social: 0.5, logico: 0.3, creativo: 0.1, tecnico: 0.1 },
    description: [
      'El derecho forma profesionales capaces de interpretar, aplicar y defender el marco legal que rige la sociedad. Un abogado puede litigar en tribunales, asesorar empresas, redactar contratos o trabajar en el sector público, siempre con la ley como herramienta principal.',
      'Más allá de memorizar códigos y leyes, el derecho exige razonamiento lógico, argumentación sólida y una enorme capacidad de comunicación oral y escrita. Es una carrera donde cada caso es distinto y donde la ética profesional juega un papel central.',
    ],
    skills: ['Argumentación Jurídica', 'Redacción de Contratos', 'Derecho Procesal', 'Negociación', 'Oratoria', 'Investigación Legal', 'Ética Profesional'],
    dailyLife: [
      { time: '08:30 AM', title: 'Revisión de Casos y Expedientes' },
      { time: '11:00 AM', title: 'Reuniones con Clientes o Audiencias' },
      { time: '03:00 PM', title: 'Redacción de Documentos Legales' },
    ],
    pros: [
      { title: 'Impacto Social Directo', text: 'Puedes defender causas que cambian la vida de personas, empresas o comunidades.' },
      { title: 'Amplia Diversidad de Campos', text: 'Desde derecho penal hasta corporativo, puedes especializarte en lo que más te apasione.' },
      { title: 'Prestigio y Reconocimiento', text: 'Es una de las profesiones con mayor tradición y respeto social.' },
    ],
    cons: [
      { title: 'Alta Carga de Estudio Continuo', text: 'Las leyes cambian y exigen actualización constante durante toda la carrera.' },
      { title: 'Presión y Confrontación', text: 'Litigar implica manejar conflictos y presión constante, incluso fuera de la corte.' },
      { title: 'Procesos Largos', text: 'Muchos casos legales pueden tardar meses o años en resolverse por completo.' },
    ],
  },
]

export function getCareerById(id) {
  return CAREERS.find(c => c.id === id)
}
