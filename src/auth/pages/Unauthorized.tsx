import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/auth/hooks/useAuth'
import { resolvePrimaryRole } from '@/auth/utils/roleResolver'

export default function Unauthorized () {
  const { roles } = useAuth()
  const navigate = useNavigate()

  const role = resolvePrimaryRole(roles)
  const isLoggedIn = roles.length > 0

  const handleBack = () => {
    if (!isLoggedIn || !role) {
      navigate("/login", { replace: true })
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
    }
  }

  return (
    <div className="h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold text-gray-800">Access Denied</h1>

      <p className="text-gray-500 text-center max-w-sm">
        {isLoggedIn
          ? "You don’t have permission to access this section."
          : "Please log in to continue."}
      </p>

      <button
        onClick={handleBack}
        className="mt-4 px-4 py-2 rounded-lg bg-[#273AB5] text-white hover:bg-[#1f2f9a]"
      >
        {isLoggedIn ? "Go back to dashboard" : "Go to login"}
      </button>
    </div>
  )
}
