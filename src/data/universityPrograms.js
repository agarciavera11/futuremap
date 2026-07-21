import { CAREERS } from './careers'
import { UNIVERSITIES } from './universities'

const RANK_SALARY_MULTIPLIER  = { 1: 1.15, 2: 1.05, 3: 0.95, 4: 0.85 }
const RANK_EMPLOYABILITY_ADJ  = { 1: 3, 2: 1, 3: -1, 4: -3 }
const RANK_RATING_ADJ         = { 1: 0.4, 2: 0.2, 3: 0, 4: -0.2 }
const RANK_REVIEW_COUNT       = { 1: 45, 2: 38, 3: 27, 4: 19 }
const RANK_BREAKDOWN = {
  1: { 5: 58, 4: 28, 3: 9,  2: 3, 1: 2 },
  2: { 5: 50, 4: 32, 3: 12, 2: 4, 1: 2 },
  3: { 5: 42, 4: 34, 3: 16, 2: 5, 1: 3 },
  4: { 5: 35, 4: 35, 3: 18, 2: 8, 1: 4 },
}

// Preserve exact figures for the reference example (ESPOL - Ingeniería de Software).
const RATING_OVERRIDES = {
  'espol:software': { average: 4.2, total: 45 },
}

const CAREER_STATS = {
  software:    { years: 4, difficulty: 'Alta',  salaryBaseMin: 700,  employabilityBase: 92 },
  diseno:      { years: 4, difficulty: 'Media', salaryBaseMin: 550,  employabilityBase: 85 },
  medicina:    { years: 6, difficulty: 'Alta',  salaryBaseMin: 1000, employabilityBase: 96 },
  mecatronica: { years: 5, difficulty: 'Alta',  salaryBaseMin: 700,  employabilityBase: 90 },
  derecho:     { years: 5, difficulty: 'Media', salaryBaseMin: 600,  employabilityBase: 88 },
  civil:       { years: 5, difficulty: 'Alta',  salaryBaseMin: 650,  employabilityBase: 91 },
  economia:    { years: 4, difficulty: 'Media', salaryBaseMin: 600,  employabilityBase: 84 },
  psicologia:  { years: 5, difficulty: 'Media', salaryBaseMin: 500,  employabilityBase: 87 },
  arquitectura:{ years: 5, difficulty: 'Media', salaryBaseMin: 550,  employabilityBase: 82 },
  enfermeria:  { years: 4, difficulty: 'Media', salaryBaseMin: 450,  employabilityBase: 94 },
  comunicacion:{ years: 4, difficulty: 'Media', salaryBaseMin: 450,  employabilityBase: 80 },
  educacion:   { years: 4, difficulty: 'Baja',  salaryBaseMin: 400,  employabilityBase: 88 },
}

const PROGRAM_NAMES = {
  'espol:software':    'Ciencias de la Computación',
  'ug:software':       'Ingeniería en Sistemas Computacionales',
  'ucsg:software':     'Ingeniería en Sistemas',
  'ecotec:software':   'Ingeniería en Software',
  'uees:diseno':       'Diseño Gráfico y Comunicación Visual',
  'ug:diseno':         'Diseño Gráfico',
  'ucsg:diseno':       'Diseño Gráfico',
  'ecotec:diseno':     'Diseño Gráfico Digital',
  'uees:medicina':     'Medicina',
  'ug:medicina':       'Medicina',
  'ucsg:medicina':     'Medicina',
  'espol:mecatronica': 'Ingeniería en Mecatrónica',
  'ecotec:mecatronica':'Ingeniería en Mecatrónica',
  'uees:derecho':      'Derecho',
  'ug:derecho':        'Jurisprudencia',
  'ucsg:derecho':      'Derecho',
  'espol:civil':       'Ingeniería Civil',
  'ug:civil':          'Ingeniería Civil',
  'ucsg:civil':        'Ingeniería Civil',
  'epn:civil':         'Ingeniería Civil',
  'uees:economia':     'Economía',
  'ug:economia':       'Ciencias Económicas',
  'ucsg:economia':     'Economía',
  'usfq:economia':     'Economía y Finanzas',
  'uees:psicologia':   'Psicología Clínica',
  'ug:psicologia':     'Psicología',
  'ucsg:psicologia':   'Psicología',
  'uide:psicologia':   'Psicología',
  'usfq:arquitectura': 'Arquitectura',
  'epn:arquitectura':  'Arquitectura',
  'ug:arquitectura':   'Arquitectura',
  'uees:enfermeria':   'Enfermería',
  'ug:enfermeria':     'Enfermería',
  'ucsg:enfermeria':   'Enfermería',
  'cuba:enfermeria':   'Enfermería',
  'uees:comunicacion': 'Comunicación Social',
  'ug:comunicacion':   'Comunicación Social',
  'usfq:comunicacion': 'Comunicación y Medios',
  'uees:educacion':    'Educación General Básica',
  'ug:educacion':      'Educación',
  'uta:educacion':     'Educación',
}

const CURRICULUM = {
  software: [
    { name: 'Nivel 100 - I', courses: [
      { name: 'Cálculo de una Variable', credits: 3 },
      { name: 'Física: Mecánica', credits: 3, difficulty: 'alta' },
      { name: 'Fundamentos de Programación', credits: 3 },
      { name: 'Análisis y Resolución de Problemas', credits: 3 },
      { name: 'Complementarias de Artes, Deportes e Idiomas', credits: 1 },
      { name: 'Inglés I', credits: 2 },
    ]},
    { name: 'Nivel 100 - II', courses: [
      { name: 'Álgebra Lineal', credits: 3 },
      { name: 'Cálculo Vectorial', credits: 3, difficulty: 'alta' },
      { name: 'Computación y Sociedad', credits: 2 },
      { name: 'Programación Orientada a Objetos', credits: 3 },
      { name: 'Comunicación', credits: 2 },
      { name: 'Inglés II', credits: 2 },
    ]},
    { name: 'Nivel 200 - I', courses: [
      { name: 'Fundamentos de Electricidad y Sistemas Digitales', credits: 2 },
      { name: 'Matemáticas Discretas', credits: 3 },
      { name: 'Estructuras de Datos', credits: 3 },
      { name: 'Diseño de Software', credits: 2 },
      { name: 'Sistemas de Bases de Datos', credits: 3 },
      { name: 'Inglés III', credits: 2 },
    ]},
    { name: 'Nivel 200 - II', courses: [
      { name: 'Organización de Computadores', credits: 2 },
      { name: 'Programación de Sistemas', credits: 3 },
      { name: 'Estadística', credits: 3 },
      { name: 'Interacción Humano Computador', credits: 2 },
      { name: 'Redes de Datos', credits: 3 },
      { name: 'Inglés IV', credits: 2 },
    ]},
    { name: 'Nivel 300 - I', courses: [
      { name: 'SSistemas Operativos', credits: 3 },
      { name: 'Análisis de Algoritmos', credits: 2 },
      { name: 'Desarrollo de Aplicaciones Web y Móviles', credits: 3 },
      { name: 'Ingeniería de Software I', credits: 2 },
      { name: 'Emprendimiento e Innovación', credits: 3 },
      { name: 'Inglés V', credits: 2 },
    ]},
    { name: 'Nivel 300 - II', courses: [
      { name: 'Seguridad de la Información', credits: 2 },
      { name: 'Metodología de la Investigación en Computación', credits: 2 },
      { name: 'Lenguajes de Programación', credits: 3 },
      { name: 'Ingeniería de Software', credits: 3 },
      { name: 'Ciencias de la Sostenibilidad', credits: 3 },
      { name: 'Prácticas de Servicio Comunitario', credits: 2 },
    ]},
    { name: 'Nivel 400 - I', courses: [
      { name: 'Inteligencia Artificial', credits: 3 },
      { name: 'Sistemas de Información', credits: 2 },
      { name: 'Sistemas Distribuidos y Computación en la Nube', credits: 3 },
      { name: 'Dirección de Proyectos Informáticos', credits: 2 },
      { name: 'Itinerario', credits: 3 }
    ]},
    { name: 'Nivel 400 - II', courses: [
      { name: 'Complementarias de Humanísticas', credits: 1 },
      { name: 'Materia Integradora de Computación', credits: 3 },
      { name: 'Itinerario', credits: 3 },
      { name: 'Prácticas Preprofesionales Empresariales', credits: 5 },
    ]},
  ],
  diseno: [
    { name: 'Nivel 100 - I', courses: [
      { name: 'Arte y Tecnología', credits: 2 },
      { name: 'Dibujo I', credits: 3 },
      { name: 'Matemáticas', credits: 3 },
      { name: 'Análisis y Resolución de Problemas', credits: 3 },
      { name: 'Complementarias de Artes, Deportes e Idiomas', credits: 1 },
      { name: 'Inglés I', credits: 2 },
    ]},
    { name: 'Nivel 100 - II', courses: [
      { name: 'Complementarias de Humanísticas', credits: 1 },
      { name: 'Historia del Arte', credits: 3 },
      { name: 'Dibujo II', credits: 3 },
      { name: 'Arte y Ciencia', credits: 3 },
      { name: 'Fundamentos de Progrmación', credits: 3 },
      { name: 'Inglés II', credits: 2 },
    ]},
    { name: 'Nivel 200 - I', courses: [
      { name: 'Comunicación', credits: 2 },
      { name: 'Historia del Diseño', credits: 3 },
      { name: 'Técnicas Pictóricas', credits: 3 },
      { name: 'Teoría de la Comunicación', credits: 3 },
      { name: 'Estadística', credits: 2 },
      { name: 'Inglés III', credits: 2 },
    ]},
    { name: 'Nivel 200 - II', courses: [
      { name: 'Tipografía', credits: 2 },
      { name: 'Diseño Gráfico I', credits: 3 },
      { name: 'Taller de Ilustración', credits: 2 },
      { name: 'Antropología del Diseño', credits: 3 },
      { name: 'Redacción Creativa', credits: 3 },
      { name: 'Inglés IV', credits: 2 },
    ]},
    { name: 'Nivel 300 - I', courses: [
      { name: 'Emprendimiento e Innovación', credits: 3 },
      { name: 'Diseño Gráfico II', credits: 3 },
      { name: 'Semiótica', credits: 3 },
      { name: 'Fotografía Digital', credits: 2 },
      { name: 'Investigación Aplicada al Diseño', credits: 2},
      { name: 'Inglés V', credits: 2 },
    ]},
    { name: 'Nivel 300 - II', courses: [
      { name: 'Técnicas de Impresión', credits: 2 },
      { name: 'Diseño Gráfico III', credits: 2 },
      { name: 'Diseño Editorial', credits: 2 },
      { name: 'Dirección de Arte', credits: 2 },
      { name: 'Diseño de Marca', credits: 2 },
      { name: 'Ciencias de la Sostenibilidad', credits: 3 },
      { name: 'Prácticas de Servicio Comunitario', credits: 2 },
    ]},
    { name: 'Nivel 400 - I', courses: [
      { name: 'Diseño de Información', credits: 2 },
      { name: 'Diseño Gráfico IV', credits: 3 },
      { name: 'Proyecto de Diseño', credits: 2 },
      { name: 'Gestión del Diseño', credits: 3 },
      { name: 'Diseño Estratégico', credits: 2 },
      { name: 'Itinerario', credits: 3 }
    ]},
    { name: 'Nivel 400 - II', courses: [
      { name: 'Materia Integradora de Diseño Gráfico', credits: 3 },
      { name: 'Itinerario', credits: 3 },
      { name: 'Prácticas Preprofesionales Empresariales', credits: 5 },
    ]},
  ],
  medicina: [
    { name: 'Año I - PO 1', courses: [
      { name: 'Bioquímica' },
      { name: 'Biología Celular' },
      { name: 'Embriología' },
      { name: 'Anatomía I' },
      { name: 'Ética' },
      { name: 'Escritura Universitaria' },
    ]},
    { name: 'Año I - PO 2', courses: [
      { name: 'Biofísica' },
      { name: 'Biología Molecular y Genética' },
      { name: 'Histología' },
      { name: 'Anatomía II' },
      { name: 'Neurociencias y Psicología Médica' },
      { name: 'Metodología de la Investigación' },
    ]},
    { name: 'Año I - PO 3', courses: [
      { name: 'Fisiología Médica' },
      { name: 'Inmunología Básica' },
      { name: 'Antomía Patológica' },
      { name: 'Neuroanatomía' },
      { name: 'Epidemiología' },
      { name: 'Fundamentos de la Acción Humana' },
    ]},
    { name: 'Año II - PO 4', courses: [
      { name: 'Fisiopatología' },
      { name: 'Microbiología' },
      { name: 'Nutrición Clínica' },
      { name: 'Salud Mental' },
      { name: 'Medicina Familiar Preventiva' },
      { name: 'Salud Comunitaria' },
      { name: 'Liderazgo Emprendedor' },
      { name: 'Desarrollo Sostenible' },
    ]},
    { name: 'Año II - PO 5', courses: [
      { name: 'Farmacología' },
      { name: 'Parasitología y Micología' },
      { name: 'Simulación Clínica Soporte Vital y Trauma' },
      { name: 'Psiquiatría' },
      { name: 'Medicina Legal' },
      { name: 'Unidad de Cuidados Intensivo-Emergencia' },
      { name: 'Análisis de Datos' },
    ]},
    { name: 'Año III - PO 6', courses: [
      { name: 'Semiología General' },
      { name: 'Medicina Tropical' },
      { name: 'Imagenología' },
      { name: 'Atención Primaria de Salud' },
      { name: 'Módulo Digestivo' },
      { name: 'Módulo Respiratorio' },
      { name: 'Investigación en Ciencias de la Salud' },
    ]},
    { name: 'Año III - PO 7', courses: [
      { name: 'Dermatología' },
      { name: 'Alergología' },
      { name: 'Otorrinolaringología' },
      { name: 'Módulo Cardiovascular' },
      { name: 'Módulo Renal' },
      { name: 'Módulo Nervioso' },
    ]},
    { name: 'Año IV - PO 8', courses: [
      { name: 'Infectología' },
      { name: 'Reumatología' },
      { name: 'Oftamología' },
      { name: 'Hematología' },
      { name: 'Módulo Endocrino' },
      { name: 'Pediatría I' },
    ]},
    { name: 'Año IV - PO 9', courses: [
      { name: 'Medicina Interna I' },
      { name: 'Terapéutica' },
      { name: 'Cirugía I' },
      { name: 'Oncología' },
      { name: 'Urología' },
      { name: 'Pediatría II' },
    ]},
    { name: 'Año V - PO 10', courses: [
      { name: 'Medicina Interna II' },
      { name: 'Anestesiología' },
      { name: 'Cirugía II' },
      { name: 'Geriatría' },
      { name: 'Traumatología y Ortopedia' },
      { name: 'Ginecología y Obstetricia' },
    ]},
    { name: 'Año VI - PO 11-12', courses: [
      { name: 'Rotación de Medicina Interna' },
      { name: 'Rotación de Pediatría' },
      { name: 'Rotación de Cirugía' },
      { name: 'Rotación de Ginecología y Obstetricia' },
      { name: 'Rotación de Medicina Comunitaria' },
    ]},
  ],
  mecatronica: [
    { name: 'Nivel 100 - I', courses: [
      { name: 'Cálculo de una Variable', credits: 3 },
      { name: 'Física: Mecánica', credits: 3, difficulty: 'alta' },
      { name: 'Fundamentos de Programación', credits: 3 },
      { name: 'Análisis y Resolución de Problemas', credits: 3 },
      { name: 'Complementarias de Artes, Deportes e Idiomas', credits: 1 },
      { name: 'Inglés I', credits: 2 },
    ]},
    { name: 'Nivel 100 - II', courses: [
      { name: 'Álgebra Lineal', credits: 3 },
      { name: 'Cálculo Vectorial', credits: 3, difficulty: 'alta' },
      { name: 'Física: Electricidad y Magnetismo', credits: 3 },
      { name: 'Dibujo para Ingeniería', credits: 3 },
      { name: 'Comunicación', credits: 2 },
      { name: 'Inglés II', credits: 2 },
    ]},
    { name: 'Nivel 200 - I', courses: [
      { name: 'Ecuaciones Diferenciales', credits: 3 },
      { name: 'Métodos Numéricos', credits: 2 },
      { name: 'Mecánica Vectorial', credits: 3 },
      { name: 'Sistemas Digitales I', credits: 2 },
      { name: 'Introducción a la Mecatrónica', credits: 3 },
      { name: 'Inglés III', credits: 2 },
    ]},
    { name: 'Nivel 200 - II', courses: [
      { name: 'Matemáticas Superiores', credits: 3 },
      { name: 'Diseño de Elementos de Máquinas', credits: 3 },
      { name: 'Electricidad Básica', credits: 3 },
      { name: 'Programación Orientada a Objetos', credits: 3 },
      { name: 'Inglés IV', credits: 2 },
    ]},
    { name: 'Nivel 300 - I', courses: [
      { name: 'Sistemas de Control Aplicados', credits: 3 },
      { name: 'Introducción a la Manufactura', credits: 2 },
      { name: 'Estadística', credits: 3 },
      { name: 'Principios de Electrónica', credits: 3 },
      { name: 'Programación de Sistemas Telemáticos', credits: 2 },
      { name: 'Inglés V', credits: 2 },
    ]},
    { name: 'Nivel 300 - II', courses: [
      { name: 'Instrumentación Industrial', credits: 2 },
      { name: 'Mecánica de Maquinaria', credits: 3 },
      { name: 'Termofluidos', credits: 3 },
      { name: 'Actuadores Mecatrónicos', credits: 2 },
      { name: 'Ciencias de la Sostenibilidad', credits: 3 },
      { name: 'Prácticas de Servicio Comunitario', credits: 2 },
    ]},
    { name: 'Nivel 400 - I', courses: [
      { name: 'Complementarias de Humanísticas', credits: 1 },
      { name: 'Sistemas de Monitoreo y Control Industrial', credits: 3 },
      { name: 'Diseño y Manufactura Asistida por Computadora', credits: 2 },
      { name: 'Diseño y Simulación de Máquinas', credits: 3 },
      { name: 'Robots Móviles y Articulados', credits: 3 },
      { name: 'Sistemas Embebidos', credits: 3 },
    ]},
    { name: 'Nivel 400 - II', courses: [
      { name: 'Emprendimiento e Innovación', credits: 3 },
      { name: 'Diseño Mecatrónico', credits: 3 },
      { name: 'Sistemas Flexibles de Manufactura', credits: 2 },
      { name: 'Hidráulica y Neumática', credits: 2 },
      { name: 'Sistemas Biomecatrónicos', credits: 2 },
      { name: 'Itinerario', credits: 3 },
    ]},
    { name: 'Nivel 500 - I', courses: [
      { name: 'Materia Integradora de Mecatrónica', credits: 3 },
      { name: 'Itinerario', credits: 3 },
    ]},
  ],
  diseno: [
    { name: 'Nivel 100 - I', courses: [
      { name: 'Arte y Tecnología', credits: 2 },
      { name: 'Dibujo I', credits: 3 },
      { name: 'Matemáticas', credits: 3 },
      { name: 'Análisis y Resolución de Problemas', credits: 3 },
      { name: 'Complementarias de Artes, Deportes e Idiomas', credits: 1 },
      { name: 'Inglés I', credits: 2 },
    ]},
    { name: 'Nivel 100 - II', courses: [
      { name: 'Complementarias de Humanísticas', credits: 1 },
      { name: 'Historia del Arte', credits: 3 },
      { name: 'Dibujo II', credits: 3 },
      { name: 'Arte y Ciencia', credits: 3 },
      { name: 'Fundamentos de Progrmación', credits: 3 },
      { name: 'Inglés II', credits: 2 },
    ]},
    { name: 'Nivel 200 - I', courses: [
      { name: 'Comunicación', credits: 2 },
      { name: 'Historia del Diseño', credits: 3 },
      { name: 'Técnicas Pictóricas', credits: 3 },
      { name: 'Teoría de la Comunicación', credits: 3 },
      { name: 'Estadística', credits: 2 },
      { name: 'Inglés III', credits: 2 },
    ]},
    { name: 'Nivel 200 - II', courses: [
      { name: 'Tipografía', credits: 2 },
      { name: 'Diseño Gráfico I', credits: 3 },
      { name: 'Taller de Ilustración', credits: 2 },
      { name: 'Antropología del Diseño', credits: 3 },
      { name: 'Redacción Creativa', credits: 3 },
      { name: 'Inglés IV', credits: 2 },
    ]},
    { name: 'Nivel 300 - I', courses: [
      { name: 'Emprendimiento e Innovación', credits: 3 },
      { name: 'Diseño Gráfico II', credits: 3 },
      { name: 'Semiótica', credits: 3 },
      { name: 'Fotografía Digital', credits: 2 },
      { name: 'Investigación Aplicada al Diseño', credits: 2},
      { name: 'Inglés V', credits: 2 },
    ]},
    { name: 'Nivel 300 - II', courses: [
      { name: 'Técnicas de Impresión', credits: 2 },
      { name: 'Diseño Gráfico III', credits: 2 },
      { name: 'Diseño Editorial', credits: 2 },
      { name: 'Dirección de Arte', credits: 2 },
      { name: 'Diseño de Marca', credits: 2 },
      { name: 'Ciencias de la Sostenibilidad', credits: 3 },
      { name: 'Prácticas de Servicio Comunitario', credits: 2 },
    ]},
    { name: 'Nivel 400 - I', courses: [
      { name: 'Diseño de Información', credits: 2 },
      { name: 'Diseño Gráfico IV', credits: 3 },
      { name: 'Proyecto de Diseño', credits: 2 },
      { name: 'Gestión del Diseño', credits: 3 },
      { name: 'Diseño Estratégico', credits: 2 },
      { name: 'Itinerario', credits: 3 }
    ]},
    { name: 'Nivel 400 - II', courses: [
      { name: 'Materia Integradora de Diseño Gráfico', credits: 3 },
      { name: 'Itinerario', credits: 3 },
      { name: 'Prácticas Preprofesionales Empresariales', credits: 5 },
    ]},
  ],
  medicina: [
    { name: 'Año I - PO 1', courses: [
      { name: 'Bioquímica' },
      { name: 'Biología Celular' },
      { name: 'Embriología' },
      { name: 'Anatomía I' },
      { name: 'Ética' },
      { name: 'Escritura Universitaria' },
    ]},
    { name: 'Año I - PO 2', courses: [
      { name: 'Biofísica' },
      { name: 'Biología Molecular y Genética' },
      { name: 'Histología' },
      { name: 'Anatomía II' },
      { name: 'Neurociencias y Psicología Médica' },
      { name: 'Metodología de la Investigación' },
    ]},
    { name: 'Año I - PO 3', courses: [
      { name: 'Fisiología Médica' },
      { name: 'Inmunología Básica' },
      { name: 'Antomía Patológica' },
      { name: 'Neuroanatomía' },
      { name: 'Epidemiología' },
      { name: 'Fundamentos de la Acción Humana' },
    ]},
    { name: 'Año II - PO 4', courses: [
      { name: 'Fisiopatología' },
      { name: 'Microbiología' },
      { name: 'Nutrición Clínica' },
      { name: 'Salud Mental' },
      { name: 'Medicina Familiar Preventiva' },
      { name: 'Salud Comunitaria' },
      { name: 'Liderazgo Emprendedor' },
      { name: 'Desarrollo Sostenible' },
    ]},
    { name: 'Año II - PO 5', courses: [
      { name: 'Farmacología' },
      { name: 'Parasitología y Micología' },
      { name: 'Simulación Clínica Soporte Vital y Trauma' },
      { name: 'Psiquiatría' },
      { name: 'Medicina Legal' },
      { name: 'Unidad de Cuidados Intensivo-Emergencia' },
      { name: 'Análisis de Datos' },
    ]},
    { name: 'Año III - PO 6', courses: [
      { name: 'Semiología General' },
      { name: 'Medicina Tropical' },
      { name: 'Imagenología' },
      { name: 'Atención Primaria de Salud' },
      { name: 'Módulo Digestivo' },
      { name: 'Módulo Respiratorio' },
      { name: 'Investigación en Ciencias de la Salud' },
    ]},
    { name: 'Año III - PO 7', courses: [
      { name: 'Dermatología' },
      { name: 'Alergología' },
      { name: 'Otorrinolaringología' },
      { name: 'Módulo Cardiovascular' },
      { name: 'Módulo Renal' },
      { name: 'Módulo Nervioso' },
    ]},
    { name: 'Año IV - PO 8', courses: [
      { name: 'Infectología' },
      { name: 'Reumatología' },
      { name: 'Oftamología' },
      { name: 'Hematología' },
      { name: 'Módulo Endocrino' },
      { name: 'Pediatría I' },
    ]},
    { name: 'Año IV - PO 9', courses: [
      { name: 'Medicina Interna I' },
      { name: 'Terapéutica' },
      { name: 'Cirugía I' },
      { name: 'Oncología' },
      { name: 'Urología' },
      { name: 'Pediatría II' },
    ]},
    { name: 'Año V - PO 10', courses: [
      { name: 'Medicina Interna II' },
      { name: 'Anestesiología' },
      { name: 'Cirugía II' },
      { name: 'Geriatría' },
      { name: 'Traumatología y Ortopedia' },
      { name: 'Ginecología y Obstetricia' },
    ]},
    { name: 'Año VI - PO 11-12', courses: [
      { name: 'Rotación de Medicina Interna' },
      { name: 'Rotación de Pediatría' },
      { name: 'Rotación de Cirugía' },
      { name: 'Rotación de Ginecología y Obstetricia' },
      { name: 'Rotación de Medicina Comunitaria' },
    ]},
  ],
  civil: [
    { name: 'Nivel 100', courses: [
      { name: 'Cálculo de una Variable', credits: 3 },
      { name: 'Física: Mecánica', credits: 3, difficulty: 'alta' },
      { name: 'Dibujo para Ingeniería', credits: 2 },
      { name: 'Química General', credits: 3 },
    ]},
    { name: 'Nivel 200', courses: [
      { name: 'Mecánica de Materiales', credits: 3 },
      { name: 'Topografía', credits: 2 },
      { name: 'Resistencia de Materiales', credits: 3 },
      { name: 'Hidráulica', credits: 3 },
    ]},
    { name: 'Nivel 300', courses: [
      { name: 'Suelos y Cimentaciones', credits: 3 },
      { name: 'Estructuras I', credits: 3 },
      { name: 'Tecnología del Concreto', credits: 2 },
      { name: 'Geología Aplicada', credits: 2 },
    ]},
    { name: 'Nivel 400', courses: [
      { name: 'Estructuras II', credits: 3 },
      { name: 'Diseño Sísmico', credits: 3 },
      { name: 'Vías de Comunicación', credits: 2 },
      { name: 'Presupuesto de Obras', credits: 2 },
    ]},
    { name: 'Nivel 500', courses: [
      { name: 'Administración de Construcción', credits: 3 },
      { name: 'Prácticas Preprofesionales', credits: 5 },
    ]},
  ],
  economia: [
    { name: 'Nivel 100', courses: [
      { name: 'Introducción a la Economía', credits: 3 },
      { name: 'Matemáticas I', credits: 3 },
      { name: 'Contabilidad General', credits: 3 },
    ]},
    { name: 'Nivel 200', courses: [
      { name: 'Microeconomía', credits: 3 },
      { name: 'Macroeconomía', credits: 3 },
      { name: 'Estadística', credits: 3 },
    ]},
    { name: 'Nivel 300', courses: [
      { name: 'Economía Ecuatoriana', credits: 3 },
      { name: 'Econometría', credits: 3 },
      { name: 'Finanzas Públicas', credits: 3 },
    ]},
    { name: 'Nivel 400', courses: [
      { name: 'Desarrollo Económico', credits: 3 },
      { name: 'Investigación Aplicada', credits: 3 },
      { name: 'Prácticas Preprofesionales', credits: 5 },
    ]},
  ],
  psicologia: [
    { name: 'Nivel 100', courses: [
      { name: 'Introducción a la Psicología', credits: 3 },
      { name: 'Biología General', credits: 3 },
      { name: 'Filosofía', credits: 2 },
    ]},
    { name: 'Nivel 200', courses: [
      { name: 'Psicología del Desarrollo', credits: 3 },
      { name: 'Psicología Social', credits: 3 },
      { name: 'Estadística', credits: 3 },
    ]},
    { name: 'Nivel 300', courses: [
      { name: 'Psicología Clínica', credits: 3 },
      { name: 'Neuropsicología', credits: 3 },
      { name: 'Psicopatología', credits: 3 },
    ]},
    { name: 'Nivel 400', courses: [
      { name: 'Terapias Cognitivo-Conductuales', credits: 3 },
      { name: 'Evaluación Psicológica', credits: 3 },
      { name: 'Prácticas Preprofesionales', credits: 5 },
    ]},
  ],
  arquitectura: [
    { name: 'Nivel 100', courses: [
      { name: 'Dibujo I', credits: 3 },
      { name: 'Historia del Arte', credits: 3 },
      { name: 'Matemáticas', credits: 3 },
    ]},
    { name: 'Nivel 200', courses: [
      { name: 'Diseño Arquitectónico I', credits: 3 },
      { name: 'Urbanismo', credits: 3 },
      { name: 'Estructuras', credits: 3 },
    ]},
    { name: 'Nivel 300', courses: [
      { name: 'Diseño Arquitectónico II', credits: 3 },
      { name: 'Sustentabilidad', credits: 3 },
      { name: 'Construcción', credits: 3 },
    ]},
    { name: 'Nivel 400', courses: [
      { name: 'Diseño Arquitectónico III', credits: 3 },
      { name: 'Prácticas Preprofesionales', credits: 5 },
    ]},
  ],
  enfermeria: [
    { name: 'Nivel 100', courses: [
      { name: 'Anatomía y Fisiología', credits: 3 },
      { name: 'Fundamentos de Enfermería', credits: 3 },
      { name: 'Ética', credits: 2 },
    ]},
    { name: 'Nivel 200', courses: [
      { name: 'Farmacología', credits: 3 },
      { name: 'Microbiología', credits: 3 },
      { name: 'Cuidados Generales', credits: 3 },
    ]},
    { name: 'Nivel 300', courses: [
      { name: 'Medicina Interna', credits: 3 },
      { name: 'Cirugía', credits: 3 },
      { name: 'Pediatría', credits: 3 },
    ]},
    { name: 'Nivel 400', courses: [
      { name: 'Cuidados Intensivos', credits: 3 },
      { name: 'Prácticas Clínicas', credits: 5 },
    ]},
  ],
  comunicacion: [
    { name: 'Nivel 100', courses: [
      { name: 'Introducción a la Comunicación', credits: 3 },
      { name: 'Redacción', credits: 3 },
      { name: 'Fotografía', credits: 2 },
    ]},
    { name: 'Nivel 200', courses: [
      { name: 'Periodismo', credits: 3 },
      { name: 'Producción Audiovisual', credits: 3 },
      { name: 'Marketing Digital', credits: 3 },
    ]},
    { name: 'Nivel 300', courses: [
      { name: 'Relaciones Públicas', credits: 3 },
      { name: 'Guion y Narrativa', credits: 3 },
      { name: 'Publicidad', credits: 3 },
    ]},
    { name: 'Nivel 400', courses: [
      { name: 'Prácticas en Medios', credits: 5 },
      { name: 'Proyecto de Grado', credits: 4 },
    ]},
  ],
  educacion: [
    { name: 'Nivel 100', courses: [
      { name: 'Introducción a la Educación', credits: 3 },
      { name: 'Psicología Educacional', credits: 3 },
      { name: 'Filosofía de la Educación', credits: 2 },
    ]},
    { name: 'Nivel 200', courses: [
      { name: 'Didáctica General', credits: 3 },
      { name: 'Diseño Curricular', credits: 3 },
      { name: 'Evaluación del Aprendizaje', credits: 3 },
    ]},
    { name: 'Nivel 300', courses: [
      { name: 'Gestión Escolar', credits: 3 },
      { name: 'Inclusión Educativa', credits: 3 },
      { name: 'Prácticas Docentes', credits: 5 },
    ]},
    { name: 'Nivel 400', courses: [
      { name: 'Prácticas Preprofesionales', credits: 5 },
      { name: 'Proyecto de Grado', credits: 4 },
    ]},
  ],
  derecho: [
    { name: 'SEMESTRE I', courses: [
      { name: 'Habilidades Lingüísticas' },
      { name: 'Instituciones del Derecho Romano'},
      { name: 'Estado y Constitución'},
      { name: 'Introducción del Derecho'},
      { name: 'Historia y Filosofía del Derecho'},
    ]},
    { name: 'SEMESTRE II', courses: [
      { name: 'Ética' },
      { name: 'Metodología de la Investigación'},
      { name: 'Derecho Constitucional General'},
      { name: 'Derecho Civil I'},
      { name: 'Derecho Internacional'},
    ]},
    { name: 'SEMESTRE III', courses: [
      { name: 'Desarrollo Sostenible' },
      { name: 'Derecho Administrativo'},
      { name: 'Derecho Civil Bienes I'},
      { name: 'Derecho Penal I'},
      { name: 'Teoría General del Proceso'},
    ]},
    { name: 'SEMESTRE IV', courses: [
      { name: 'Realidad Nacional y Política del Mundo Actual' },
      { name: 'Derecho Procesal Constitucional'},
      { name: 'Derecho Civil Bienes II'},
      { name: 'Teoría General de los Actos Jurídicos'},
      { name: 'Investigación Jurídica y Transformación Social'},
    ]},
    { name: 'SEMESTRE V', courses: [
      { name: 'Emprendimiento' },
      { name: 'Decisiones Basadas en Casos & I.A.'},
      { name: 'Derechos de las Obligaciones'},
      { name: 'Procedimiento General I'},
      { name: 'Derecho Penal II'},
    ]},
    { name: 'SEMESTRE VI', courses: [
      { name: 'Derecho de Contratos I' },
      { name: 'Procedimiento General II'},
      { name: 'Derecho de Sucesiones'},
      { name: 'Derecho Mercantil'},
      { name: 'Procedimiento Penal'},
    ]},
    { name: 'SEMESTRE VII', courses: [
      { name: 'Derecho de Contratos II' },
      { name: 'Derecho Tributario'},
      { name: 'Derecho del Trabajo'},
      { name: 'Métodos Alternos de Solución de Conflictos'},
      { name: 'Derecho Societario'},
    ]},
    { name: 'SEMESTRE VIII', courses: [
      { name: 'Práctica Jurídica' },
      { name: 'Derecho Empresarial'},
      { name: 'Derecho Digital y Legaltech'},
      { name: 'Derecho Ambiental y Recursos no Renovables'},
      { name: 'Proyecto Integrador'},
    ]},
  ],
}

const TESTIMONIALS = {
  software: [
    { role: 'Graduado hace 1 año', rating: 5, text: 'La carrera tiene una salida laboral increíble en el país; encontré trabajo remoto antes de sustentar la tesis. Eso sí, prepárate para los primeros semestres: la carga matemática y de cálculo es pesada.', helpful: 12, timeAgo: 'Hace 2 meses' },
    { role: 'Estudiante de 7mo Semestre', rating: 4, text: 'Los laboratorios de cómputo son buenos, pero el enfoque es bastante teórico al inicio. Mi consejo: construye tus propios proyectos fuera de clase, eso es lo que realmente pide la industria.', helpful: 8, timeAgo: 'Hace 3 semanas' },
    { role: 'Graduado hace 3 años', rating: 5, text: 'Lo que más valoro es la lógica de programación que desarrollé desde primer semestre. Hoy trabajo en una empresa internacional gracias a esa base.', helpful: 21, timeAgo: 'Hace 5 meses' },
    { role: 'Estudiante de 4to Semestre', rating: 4, text: 'Las materias de estructuras de datos y bases de datos son intensas, pero los profesores están siempre dispuestos a resolver dudas fuera de horario.', helpful: 5, timeAgo: 'Hace 1 mes' },
  ],
  diseno: [
    { role: 'Graduada hace 2 años', rating: 5, text: 'El portafolio que construyes durante la carrera es tu mejor carta de presentación. Conseguí mi primer freelance antes de graduarme gracias a los proyectos del taller.', helpful: 14, timeAgo: 'Hace 4 meses' },
    { role: 'Estudiante de 5to Semestre', rating: 4, text: 'Las materias de branding y tipografía son mis favoritas. Sí exige mucho tiempo frente al computador y varias entregas simultáneas.', helpful: 6, timeAgo: 'Hace 2 semanas' },
    { role: 'Graduado hace 1 año', rating: 4, text: 'Aprendes a defender tus ideas frente a clientes exigentes, eso es tan valioso como el diseño en sí. La retroalimentación de los talleres es clave.', helpful: 9, timeAgo: 'Hace 3 meses' },
    { role: 'Estudiante de 3er Semestre', rating: 5, text: 'Me sorprendió lo rápido que empezamos a hacer proyectos reales para marcas. Se siente el enfoque práctico desde el principio.', helpful: 4, timeAgo: 'Hace 1 mes' },
  ],
  medicina: [
    { role: 'Interna Rotativa', rating: 5, text: 'Es una carrera exigente física y emocionalmente, pero cada guardia te enseña algo que ningún libro puede. El internado rotativo es donde todo cobra sentido.', helpful: 27, timeAgo: 'Hace 1 mes' },
    { role: 'Estudiante de 6to Semestre', rating: 4, text: 'Las materias básicas como anatomía y fisiología requieren memorización intensa. Formar grupos de estudio desde el inicio marca la diferencia.', helpful: 11, timeAgo: 'Hace 6 semanas' },
    { role: 'Graduada hace 2 años', rating: 5, text: 'No hay carrera con mayor propósito. Sí, los años son largos, pero ver a un paciente recuperarse por algo que hiciste no tiene precio.', helpful: 34, timeAgo: 'Hace 3 meses' },
    { role: 'Estudiante de 3er Semestre', rating: 4, text: 'El nivel de exigencia académica es alto desde el primer semestre, pero los profesores clínicos comparten mucha experiencia real de hospital.', helpful: 7, timeAgo: 'Hace 2 semanas' },
  ],
  mecatronica: [
    { role: 'Graduado hace 1 año', rating: 5, text: 'Poder ver un prototipo que diseñaste funcionando de verdad es una sensación única. La combinación de mecánica, electrónica y programación te abre muchas puertas.', helpful: 10, timeAgo: 'Hace 2 meses' },
    { role: 'Estudiante de 6to Semestre', rating: 4, text: 'Los talleres de robótica y control son geniales, pero se necesita invertir en materiales para los proyectos finales de cada nivel.', helpful: 6, timeAgo: 'Hace 1 mes' },
    { role: 'Graduada hace 2 años', rating: 4, text: 'Es una carrera muy completa: programas microcontroladores, diseñas piezas y entiendes circuitos, todo en la misma semana.', helpful: 13, timeAgo: 'Hace 4 meses' },
    { role: 'Estudiante de 4to Semestre', rating: 5, text: 'Las materias de física y cálculo son duras al inicio, pero una vez que llegas a las materias de especialidad todo se vuelve mucho más práctico.', helpful: 5, timeAgo: 'Hace 3 semanas' },
  ],
  derecho: [
    { role: 'Graduado hace 1 año', rating: 5, text: 'Las prácticas pre-profesionales en juzgados reales fueron lo que más me preparó para ejercer. La teoría se entiende distinto cuando la ves aplicada.', helpful: 16, timeAgo: 'Hace 2 meses' },
    { role: 'Estudiante de 7mo Semestre', rating: 4, text: 'Las materias de derecho penal y procesal exigen mucha lectura y memorización de códigos, pero los casos prácticos en clase ayudan bastante.', helpful: 9, timeAgo: 'Hace 1 mes' },
    { role: 'Graduada hace 3 años', rating: 5, text: 'Desarrollar la oratoria fue lo que más me costó al inicio, pero terminó siendo mi mayor fortaleza como litigante.', helpful: 19, timeAgo: 'Hace 5 meses' },
    { role: 'Estudiante de 3er Semestre', rating: 4, text: 'Es una carrera con mucha carga de lectura, pero los debates y simulacros de audiencia hacen las clases muy dinámicas.', helpful: 4, timeAgo: 'Hace 3 semanas' },
  ],
  civil: [
    { role: 'Ingeniero Civil', rating: 5, text: 'Ver tus diseños convertirse en edificios y puentes reales es la mayor recompensa. La topografía y cálculo estructural son la base.', helpful: 14, timeAgo: 'Hace 3 meses' },
    { role: 'Estudiante de 8vo Semestre', rating: 4, text: 'Las materias de estructuras y suelos son exigentes, pero los trabajos de campo realmente te preparan para la obra.', helpful: 8, timeAgo: 'Hace 1 mes' },
  ],
  economia: [
    { role: 'Analista Bancario', rating: 5, text: 'La economía me abrió las puertas del sector financiero. Los modelos econométricos son habilidades muy valoradas.', helpful: 11, timeAgo: 'Hace 2 meses' },
    { role: 'Estudiante de 6to Semestre', rating: 4, text: 'Las matemáticas al inicio son fuertes, pero una vez que entiendes los modelos todo cobra sentido.', helpful: 6, timeAgo: 'Hace 3 semanas' },
  ],
  psicologia: [
    { role: 'Psicóloga Clínica', rating: 5, text: 'Acompañar a personas en sus momentos más difíciles es una responsabilidad enorme pero muy gratificante.', helpful: 18, timeAgo: 'Hace 2 meses' },
    { role: 'Estudiante de 5to Semestre', rating: 4, text: 'Psicopatología y neuropsicología son complejas, pero los casos prácticos hacen que todo se entienda.', helpful: 7, timeAgo: 'Hace 1 mes' },
  ],
  arquitectura: [
    { role: 'Arquitecto recién graduado', rating: 5, text: 'El taller de diseño es el corazón de la carrera. Cada proyecto es un reto creativo diferente.', helpful: 12, timeAgo: 'Hace 3 meses' },
    { role: 'Estudiante de 7mo Semestre', rating: 4, text: 'La combinación de arte y técnica es lo que me atrajo. El modelado 3D es una materia que disfruto mucho.', helpful: 5, timeAgo: 'Hace 2 semanas' },
  ],
  enfermeria: [
    { role: 'Enfermera en Hospital General', rating: 5, text: 'El contacto humano es constante. Los turnos son exigentes, pero ver a tus pacientes recuperarse lo vale todo.', helpful: 15, timeAgo: 'Hace 1 mes' },
    { role: 'Estudiante de 4to Semestre', rating: 4, text: 'Las prácticas en hospital empezaron desde el segundo año, lo cual es muy valioso para la formación.', helpful: 9, timeAgo: 'Hace 2 semanas' },
  ],
  comunicacion: [
    { role: 'Productora de Contenido', rating: 5, text: 'La comunicación social me dio las herramientas para trabajar en medios digitales y producción audiovisual.', helpful: 10, timeAgo: 'Hace 2 meses' },
    { role: 'Estudiante de 6to Semestre', rating: 4, text: 'Producción audiovisual y marketing digital son materias que realmente te preparan para el mercado actual.', helpful: 4, timeAgo: 'Hace 1 mes' },
  ],
  educacion: [
    { role: 'Docente de Educación General', rating: 5, text: 'Formar a las nuevas generaciones es una vocación. Las vacaciones alineadas con los estudiantes son un plus.', helpful: 13, timeAgo: 'Hace 2 meses' },
    { role: 'Estudiante de 5to Semestre', rating: 4, text: 'Las prácticas docentes empezaron temprano y eso me ayudó a confirmar que esta era mi vocación.', helpful: 6, timeAgo: 'Hace 3 semanas' },
  ],
}

export function getUniversityCareerProgram(universityId, careerId) {
  const university = UNIVERSITIES.find(u => u.id === universityId)
  const career = CAREERS.find(c => c.id === careerId)
  const offering = university?.offerings[careerId]

  if (!university || !career || !offering) return null

  const key = `${universityId}:${careerId}`
  const rank = offering.rank
  const stats = CAREER_STATS[careerId]

  const salaryMult = RANK_SALARY_MULTIPLIER[rank] ?? 1
  const salaryMin = Math.round((stats.salaryBaseMin * salaryMult) / 10) * 10
  const salaryMax = Math.round((salaryMin * 1.4) / 10) * 10

  const employability = Math.min(99, Math.max(70, stats.employabilityBase + (RANK_EMPLOYABILITY_ADJ[rank] ?? 0)))

  const override = RATING_OVERRIDES[key]
  const ratingAverage = override?.average
    ?? Math.round((Math.min(4.9, Math.max(3.5, 4.0 + (RANK_RATING_ADJ[rank] ?? 0)))) * 10) / 10
  const reviewTotal = override?.total ?? (RANK_REVIEW_COUNT[rank] ?? 20)

  return {
    university,
    career,
    programName: PROGRAM_NAMES[key] ?? career.name,
    accredited: true,
    nationalRank: rank,
    years: stats.years,
    semesters: stats.years * 2,
    difficulty: stats.difficulty,
    salaryMin,
    salaryMax,
    employability,
    curriculum: CURRICULUM[careerId],
    rating: {
      average: ratingAverage,
      total: reviewTotal,
      breakdown: RANK_BREAKDOWN[rank] ?? RANK_BREAKDOWN[3],
    },
    testimonials: TESTIMONIALS[careerId],
    officialUrl: university.officialUrl || '#',
    mallaUrl: university.mallaUrl || '#',
  }
}
