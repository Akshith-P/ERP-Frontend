import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/auth/hooks/useAuth'
import { resolvePrimaryRole } from '@/auth/utils/roleResolver'

export default function RootRedirect () {
  const { roles } = useAuth()
  const location = useLocation()

  if (location.pathname !== '/') {
    return null
  }

  const role = resolvePrimaryRole(roles)

  if (!role) {
    return <Navigate to='/login' replace />
  }

  switch (role) {
    case 'HR':
      return <Navigate to='/hr' replace />
    case 'PM':
      return <Navigate to='/pm' replace />
    case 'DEV':
      return <Navigate to='/dev' replace />
    case 'MANAGEMENT':
      return <Navigate to='/management' replace />
    default:
      return <Navigate to='/login' replace />
  }
}
