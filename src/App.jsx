import { Routes, Route } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import Landing            from './pages/Landing'
import TestVocacional     from './pages/TestVocacional'
import AnalizandoPerfil   from './pages/AnalizandoPerfil'
import Resultados         from './pages/Resultados'
import Carreras           from './pages/Carreras'
import DetalleCarrera     from './pages/DetalleCarrera'
import UniversidadPrograma from './pages/UniversidadPrograma'
import Premium            from './pages/Premium'
import Comparador         from './pages/Comparador'
import Dashboard          from './pages/Dashboard'

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/"                              element={<Landing />} />
        <Route path="/test"                          element={<TestVocacional />} />
        <Route path="/test/analizando"                element={<AnalizandoPerfil />} />
        <Route path="/resultados"                     element={<Resultados />} />
        <Route path="/carreras"                       element={<Carreras />} />
        <Route path="/carreras/:id"                   element={<DetalleCarrera />} />
        <Route path="/carreras/:careerId/:universityId" element={<UniversidadPrograma />} />
        <Route path="/premium"                        element={<Premium />} />
        <Route path="/comparador"                     element={<Comparador />} />
        <Route path="/dashboard"                      element={<Dashboard />} />
      </Routes>
      <Analytics />
    </>
  )
}
