import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

// Auth
import Login from '@/pages/Login'
import ProtectedRoute from '@/components/layout/ProtectedRoute'

// Admin pages
import AdminDashboard from '@/pages/admin/Dashboard'
import Students      from '@/pages/admin/Students'
import Teachers      from '@/pages/admin/Teachers'
import Classes       from '@/pages/admin/Classes'
import Majors        from '@/pages/admin/Majors'
import AdminReports  from '@/pages/admin/Reports'
import AdminProfile  from '@/pages/admin/Profile'
import AdminSettings from '@/pages/admin/Settings'

// Guru pages
import GuruDashboard from '@/pages/guru/Dashboard'
import Attendance    from '@/pages/guru/Attendance'
import Schedule      from '@/pages/guru/Schedule'
import GuruReports   from '@/pages/guru/Reports'
import GuruProfile   from '@/pages/guru/Profile'

export default function App() {
  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        <Routes>
          {/* Public */}
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Admin routes */}
          <Route path="/admin/dashboard" element={
            <ProtectedRoute requiredRole="admin"><AdminDashboard /></ProtectedRoute>
          } />
          <Route path="/admin/siswa" element={
            <ProtectedRoute requiredRole="admin"><Students /></ProtectedRoute>
          } />
          <Route path="/admin/guru" element={
            <ProtectedRoute requiredRole="admin"><Teachers /></ProtectedRoute>
          } />
          <Route path="/admin/kelas" element={
            <ProtectedRoute requiredRole="admin"><Classes /></ProtectedRoute>
          } />
          <Route path="/admin/jurusan" element={
            <ProtectedRoute requiredRole="admin"><Majors /></ProtectedRoute>
          } />
          <Route path="/admin/laporan" element={
            <ProtectedRoute requiredRole="admin"><AdminReports /></ProtectedRoute>
          } />
          <Route path="/admin/profil" element={
            <ProtectedRoute requiredRole="admin"><AdminProfile /></ProtectedRoute>
          } />
          <Route path="/admin/pengaturan" element={
            <ProtectedRoute requiredRole="admin"><AdminSettings /></ProtectedRoute>
          } />

          {/* Guru routes */}
          <Route path="/guru/dashboard" element={
            <ProtectedRoute requiredRole="guru"><GuruDashboard /></ProtectedRoute>
          } />
          <Route path="/guru/absensi" element={
            <ProtectedRoute requiredRole="guru"><Attendance /></ProtectedRoute>
          } />
          <Route path="/guru/jadwal" element={
            <ProtectedRoute requiredRole="guru"><Schedule /></ProtectedRoute>
          } />
          <Route path="/guru/laporan" element={
            <ProtectedRoute requiredRole="guru"><GuruReports /></ProtectedRoute>
          } />
          <Route path="/guru/profil" element={
            <ProtectedRoute requiredRole="guru"><GuruProfile /></ProtectedRoute>
          } />

          {/* 404 fallback */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  )
}