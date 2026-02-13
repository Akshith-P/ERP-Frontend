import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/auth/hooks/useAuth'
import { resolvePrimaryRole } from '@/auth/utils/roleResolver'

export default function NotFound() {
  const { roles } = useAuth()
  const navigate = useNavigate()

  const role = resolvePrimaryRole(roles)
  const isLoggedIn = roles.length > 0

  const handleAction = () => {
    if (!isLoggedIn || !role) {
      navigate('/login', { replace: true })
      return
    }

    switch (role) {
      case 'HR':
        navigate('/hr', { replace: true })
        break
      case 'PM':
        navigate('/pm', { replace: true })
        break
      case 'DEV':
        navigate('/dev', { replace: true })
        break
      case 'MANAGEMENT':
        navigate('/management', { replace: true })
        break
      default:
        navigate('/login', { replace: true })
    }
  }

  return (
    <div className="h-screen flex flex-col items-center justify-center gap-4 text-center px-4">
      <h1 className="text-4xl font-bold text-gray-800">404</h1>

      <p className="text-gray-500 max-w-md">
        The page you are looking for does not exist or may have been moved.
      </p>

      <button
        onClick={handleAction}
        className="mt-4 px-4 py-2 rounded-lg bg-primary text-white"
      >
        {isLoggedIn ? 'Go to Dashboard' : 'Go to Login'}
      </button>
    </div>
  )
}