import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './Layout'
import Dashboard from './pages/Dashboard'
import Patientenliste from './pages/Patientenliste'
import ArztbriefEditor from './pages/ArztbriefEditor'
import Verlaufsdokumentation from './pages/Verlaufsdokumentation'
import Schmerzmessung from './pages/Schmerzmessung'
import ICDCodierung from './pages/ICDCodierung'
import Analytik from './pages/Analytik'

const pages = [
  { path: '/dashboard', element: <Dashboard />, name: 'Dashboard' },
  { path: '/patientenliste', element: <Patientenliste />, name: 'Patientenliste' },
  { path: '/arztbrief', element: <ArztbriefEditor />, name: 'ArztbriefEditor' },
  { path: '/verlauf', element: <Verlaufsdokumentation />, name: 'Verlaufsdokumentation' },
  { path: '/schmerzmessung', element: <Schmerzmessung />, name: 'Schmerzmessung' },
  { path: '/icd-codierung', element: <ICDCodierung />, name: 'ICDCodierung' },
  { path: '/analytik', element: <Analytik />, name: 'Analytik' },
]

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      {pages.map(({ path, element, name }) => (
        <Route
          key={path}
          path={path}
          element={<Layout currentPageName={name}>{element}</Layout>}
        />
      ))}
    </Routes>
  )
}
