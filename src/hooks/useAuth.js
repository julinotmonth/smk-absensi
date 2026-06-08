import useAuthStore from '@/store/authStore'

export const useAuth = () => {
  const { user, token, login, logout } = useAuthStore()
  const isAuthenticated = !!token
  const isAdmin = user?.role === 'admin'
  const isGuru = user?.role === 'guru'
  return { user, token, isAuthenticated, isAdmin, isGuru, login, logout }
}
