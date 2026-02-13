import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/auth/hooks/useAuth'
import type { JSX } from 'react'

interface ProtectedRouteProps {
  children: JSX.Element
  allowedRoles: readonly string[] | '*'
}

export default function ProtectedRoute ({
  children,
  allowedRoles
}: ProtectedRouteProps) {
  const { roles, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return null 
  }

  const isLoggedIn = roles.length > 0
  const isAllowed = roles.some(role => allowedRoles.includes(role))

  if (!isLoggedIn) {
    return <Navigate to='/login' replace state={{ from: location.pathname }} />
  }

  if (allowedRoles.includes('*')) {
    return <>{children}</>
  }

  if (!isAllowed) {
    return <Navigate to='/unauthorized' replace />
  }

  return <>{children}</>
}
