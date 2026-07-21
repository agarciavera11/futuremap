import espolLogo    from '../assets/espolLogo.png'
import ucsgLogo     from '../assets/UCSGLogo.png'
import ugLogo       from '../assets/UdeGuayaquilLogo.png'
import ecotecLogo   from '../assets/EcotecLogo.png'
import ueesLogo     from '../assets/UEESLogo.png'

import espolCardImg  from '../assets/ESPOLCardImg.jpeg'
import ueesCardImg   from '../assets/UEESCardImg.jpg'
import ugCardImg     from '../assets/UGCardImg.jpg'
import ucsgCardImg   from '../assets/UCSGCardImg.jpg'
import ecotecCardImg from '../assets/EcotecCardImg.jpg'

export const UNIVERSITIES = [
  {
    id: 'espol',
    name: 'ESPOL',
    fullName: 'Escuela Superior Politécnica del Litoral',
    city: 'Guayaquil',
    logo: espolLogo,
    cardImage: espolCardImg,
    officialUrl: "https://www.espol.edu.ec/es",
    mallaUrl: "https://www.espol.edu.ec/es/admision/oferta-academica",
    offerings: {
      software: { rank: 1, acceptance: 12 },
      mecatronica: { rank: 1, acceptance: 14 },
      civil: { rank: 2, acceptance: 18 },
    },
  },
  {
    id: 'uees',
    name: 'UEES',
    fullName: 'Universidad Espíritu Santo',
    city: 'Guayaquil',
    logo: ueesLogo,
    cardImage: ueesCardImg,
    officialUrl: null,
    mallaUrl: null,
    offerings: {
      derecho: { rank: 3, acceptance: 33 },
      medicina: { rank: 3, acceptance: 28 },
      diseno: { rank: 3, acceptance: 40 },
      economia: { rank: 3, acceptance: 35 },
      psicologia: { rank: 2, acceptance: 30 },
      enfermeria: { rank: 3, acceptance: 25 },
      comunicacion: { rank: 2, acceptance: 32 },
      educacion: { rank: 3, acceptance: 38 },
    },
  },
  {
    id: 'ug',
    name: 'Universidad de Guayaquil',
    fullName: 'Universidad de Guayaquil',
    city: 'Guayaquil',
    logo: ugLogo,
    cardImage: ugCardImg,
    officialUrl: null,
    mallaUrl: null,
    offerings: {
      medicina: { rank: 1, acceptance: 6 },
      derecho: { rank: 2, acceptance: 11 },
      software: { rank: 3, acceptance: 9 },
      diseno: { rank: 4, acceptance: 15 },
      civil: { rank: 1, acceptance: 10 },
      economia: { rank: 2, acceptance: 20 },
      psicologia: { rank: 1, acceptance: 18 },
      arquitectura: { rank: 3, acceptance: 22 },
      enfermeria: { rank: 1, acceptance: 12 },
      comunicacion: { rank: 3, acceptance: 28 },
      educacion: { rank: 1, acceptance: 20 },
    },
  },
  {
    id: 'ucsg',
    name: 'Universidad Católica de Guayaquil',
    fullName: 'Universidad Católica de Santiago de Guayaquil',
    city: 'Guayaquil',
    logo: ucsgLogo,
    cardImage: ucsgCardImg,
    officialUrl: null,
    mallaUrl: null,
    offerings: {
      medicina: { rank: 2, acceptance: 22 },
      derecho: { rank: 1, acceptance: 30 },
      software: { rank: 2, acceptance: 35 },
      diseno: { rank: 1, acceptance: 38 },
      civil: { rank: 3, acceptance: 25 },
      economia: { rank: 1, acceptance: 18 },
      psicologia: { rank: 3, acceptance: 28 },
      enfermeria: { rank: 2, acceptance: 20 },
    },
  },
  {
    id: 'ecotec',
    name: 'Ecotec',
    fullName: 'Universidad Tecnológica Ecotec',
    city: 'Guayaquil',
    logo: ecotecLogo,
    cardImage: ecotecCardImg,
    officialUrl: null,
    mallaUrl: null,
    offerings: {
      software: { rank: 4, acceptance: 42 },
      diseno: { rank: 2, acceptance: 45 },
      mecatronica: { rank: 2, acceptance: 40 },
    },
  },
  {
    id: 'usfq',
    name: 'USFQ',
    fullName: 'Universidad San Francisco de Quito',
    city: 'Quito',
    logo: null,
    cardImage: null,
    officialUrl: null,
    mallaUrl: null,
    offerings: {
      economia: { rank: 1, acceptance: 15 },
      arquitectura: { rank: 1, acceptance: 12 },
      comunicacion: { rank: 1, acceptance: 20 },
    },
  },
  {
    id: 'epn',
    name: 'EPN',
    fullName: 'Escuela Politécnica Nacional',
    city: 'Quito',
    logo: null,
    cardImage: null,
    officialUrl: null,
    mallaUrl: null,
    offerings: {
      civil: { rank: 2, acceptance: 14 },
      arquitectura: { rank: 2, acceptance: 16 },
      software: { rank: 1, acceptance: 8 },
    },
  },
  {
    id: 'uide',
    name: 'UIDE',
    fullName: 'Universidad Indoamérica',
    city: 'Quito',
    logo: null,
    cardImage: null,
    officialUrl: null,
    mallaUrl: null,
    offerings: {
      psicologia: { rank: 1, acceptance: 20 },
    },
  },
  {
    id: 'uta',
    name: 'UTA',
    fullName: 'Universidad Técnica de Ambato',
    city: 'Ambato',
    logo: null,
    cardImage: null,
    officialUrl: null,
    mallaUrl: null,
    offerings: {
      educacion: { rank: 2, acceptance: 22 },
      civil: { rank: 4, acceptance: 30 },
    },
  },
  {
    id: 'cuba',
    name: 'CUBA',
    fullName: 'Universidad Católica Bolivariana de Azuay',
    city: 'Cuenca',
    logo: null,
    cardImage: null,
    officialUrl: null,
    mallaUrl: null,
    offerings: {
      enfermeria: { rank: 1, acceptance: 15 },
    },
  },
]

export function getUniversitiesForCareer(careerId) {
  return UNIVERSITIES
    .filter(u => u.offerings[careerId])
    .map(u => ({
      id: u.id,
      name: u.name,
      city: u.city,
      cardImage: u.cardImage,
      rank: u.offerings[careerId].rank,
      acceptance: u.offerings[careerId].acceptance,
    }))
    .sort((a, b) => a.rank - b.rank)
}

export function getUniversityById(id) {
  return UNIVERSITIES.find(u => u.id === id)
}
