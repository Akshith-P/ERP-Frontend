import { createContext, useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { login, logout, getCurrentUserRoles } from '../services/authService'
import { registerLogoutHandler } from '@/api/axios'
import { getUserProfile } from '@/profile/services/profileService'
import { AppToast } from '@/components/common/AppToast'

export interface AuthUser {
  email: string
  fullName: string
  avatarUrl?: string | null
  employeeId?: string
}

export interface AuthContextType {
  user: AuthUser | null
  roles: string[]
  loading: boolean
  loginUser: (email: string, password: string) => Promise<string[]>
  logoutUser: () => Promise<void>
  updateUser: (partialUser: Partial<AuthUser>) => void
}

export const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider ({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [roles, setRoles] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  const navigate = useNavigate()
  const location = useLocation()

  const updateUser = (partialUser: Partial<AuthUser>) => {
    setUser(prev => (prev ? { ...prev, ...partialUser } : prev))
  }

  const loginUser = async (email: string, password: string) => {
    const roles = await login(email, password)

    const profile = await getUserProfile()

    setUser({
      email: profile.email,
      fullName: profile.fullName,
      avatarUrl: profile.avatarUrl,
      employeeId: profile.employeeId
    })

    setRoles(roles)
    return roles
  }

  const logoutUser = async () => {
    try {
      await logout()
      AppToast.success('Logged out successfully')
    } finally {
      setUser(null)
      setRoles([])
      navigate('/login', { replace: true })
    }
  }

  useEffect(() => {
    const restoreSession = async () => {
      const PUBLIC_ROUTES = ['/login']

      if (PUBLIC_ROUTES.includes(location.pathname)) {
        setLoading(false)
        return
      }
      try {
        const profile = await getUserProfile()
        const restoredRoles = await getCurrentUserRoles()

        if (!restoredRoles || restoredRoles.length === 0) {
          throw new Error('No roles found')
        }

        setUser({
          email: profile.email,
          fullName: profile.fullName,
          avatarUrl: profile.avatarUrl,
          employeeId: profile.employeeId
        })
        setRoles(restoredRoles)
      } catch (err) {
        setUser(null)
        setRoles([])
      } finally {
        setLoading(false)
      }
    }

    restoreSession()
  }, [])

  useEffect(() => {
    registerLogoutHandler(logoutUser)
  }, [])

  return (
    <AuthContext.Provider
      value={{ user, roles, loading, loginUser, logoutUser, updateUser }}
    >
      {children}
    </AuthContext.Provider>
  )
}
