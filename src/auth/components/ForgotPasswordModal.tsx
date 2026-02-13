import { useState } from 'react'
import { AppButton } from '@/components/common/AppButton'
import { AppToast } from '@/components/common/AppToast'
import { forgotPassword } from '@/auth/services/authService'

interface Props {
  open: boolean
  onClose: () => void
}

export default function ForgotPasswordModal ({ open, onClose }: Props) {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  if (!open) return null

  const handleSubmit = async () => {
    if (!email) {
      AppToast.error('Please enter your email address')
      return
    }

    try {
      setLoading(true)
      await forgotPassword(email)

      AppToast.success(
        'If this email exists, a password reset link has been sent.'
      )
      onClose()
    } catch {
      AppToast.error('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40'>
      <div className='bg-white rounded-default w-full max-w-md px-8 py-6'>
        <div className='text-center mb-6'>
          <h2 className='text-lg font-semibold text-gray-900'>
            Forgot Password
          </h2>
          <p className='text-sm text-gray-500 mt-1'>
            Please enter the email used to create your account
          </p>
        </div>

        <div className='space-y-2'>
          <label className='text-sm font-medium text-gray-900'>
            Email Address
          </label>
          <input
            type='email'
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder='Enter your email address'
            className='w-full border border-border rounded-default px-3 py-2'
          />
        </div>

        <div className='mt-8 flex justify-center gap-4'>
          <AppButton
            variant='outline-primary'
            fullWidth={false}
            onClick={onClose}
            className='px-10'
          >
            Cancel
          </AppButton>

          <AppButton
            variant='primary'
            fullWidth={false}
            loading={loading}
            onClick={handleSubmit}
            className='px-6'
          >
            Request Password Reset
          </AppButton>
        </div>
      </div>
    </div>
  )
}