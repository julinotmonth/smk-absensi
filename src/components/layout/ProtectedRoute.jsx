import { Navigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'

/**
 * ProtectedRoute — redirect ke /login jika tidak terautentikasi.
 * @param {string} requiredRole - 'admin' | 'guru' | undefined (any)
 */
export default function ProtectedRoute({ children, requiredRole }) {
  const { isAuthenticated, user } = useAuth()

  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to={user?.role === 'admin' ? '/admin/dashboard' : '/guru/dashboard'} replace />
  }
  return children
}
