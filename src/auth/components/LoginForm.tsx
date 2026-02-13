import { useState } from 'react'
import { AppInput } from '@/components/common/AppInput'
import { AppButton } from '@/components/common/AppButton'
import { AppToast } from '@/components/common/AppToast'
import { useAuth } from '@/auth/hooks/useAuth'
import { useNavigate } from 'react-router-dom'
import ForgotPasswordModal from './ForgotPasswordModal'

export default function LoginForm () {
  const navigate = useNavigate()
  const { loginUser } = useAuth()
  const [ShowForgotModal, setShowForgotModal] = useState(false)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  const handleLogin = async () => {
    if (!email || !password) {
      AppToast.warning('Please enter email and password')
      return
    }

    if (!emailRegex.test(email)) {
      AppToast.error('Please enter a valid email address')
      return
    }

    try {
      setLoading(true)

      const userRoles = await loginUser(email, password)

      AppToast.success('Login successful')

      if (userRoles.includes('HR User') || userRoles.includes('HR & Finance'))
        navigate('/hr', { replace: true })
      else if (userRoles.includes('Project Manager'))
        navigate('/pm', { replace: true })
      else if (userRoles.includes('Developer'))
        navigate('/dev', { replace: true })
      else if (userRoles.includes('Management'))
        navigate('/management', { replace: true })
      else {
        navigate('/unauthorized', { replace: true })
      }
    } catch (err: any) {
      AppToast.error(err.message || 'Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className='w-full max-w-md flex flex-col gap-8 min-h-105'>
        <div className='space-y-2'>
          <h2 className='text-3xl font-bold text-gray-900'>
            Log in to your account
          </h2>
          <p className='text-gray-500 mt-1'>
            Manage HR operations, project budgets, and approvals.
          </p>
        </div>
        <div className='flex flex-col gap-6'>
          <AppInput
            label='Email'
            type='email'
            placeholder='Enter your email'
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <AppInput
            label='Password'
            type='password'
            placeholder='••••••••'
            value={password}
            onChange={e => setPassword(e.target.value)}
            rightSlot={
              <button
                type='button'
                onClick={() => setShowForgotModal(true)}
                className='text-sm font-semibold text-primary hover:underline'
              >
                Forgot Password?
              </button>
            }
          />
          <AppButton loading={loading} onClick={handleLogin}>
            Log In
          </AppButton>
        </div>
      </div>
      <ForgotPasswordModal
        open={ShowForgotModal}
        onClose={() => setShowForgotModal(false)}
      />
    </>
  )
}
