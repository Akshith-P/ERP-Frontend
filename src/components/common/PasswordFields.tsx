import { CircleAlert } from 'lucide-react'
import { AppInput } from './AppInput'

interface PasswordFieldsProps {
  newPassword: string
  confirmPassword: string
  onNewPasswordChange: (value: string) => void
  onConfirmPasswordChange: (value: string) => void
  isMatch: boolean
  isPasswordValid: boolean
}

export default function PasswordFields ({
  newPassword,
  confirmPassword,
  onNewPasswordChange,
  onConfirmPasswordChange,
  isMatch,
  isPasswordValid
}: PasswordFieldsProps) {
  const isConfirmEmpty = confirmPassword.length === 0

  const iconColor = isConfirmEmpty
    ? 'text-gray-400'
    : isMatch && isPasswordValid
    ? 'text-green-500'
    : 'text-red-500'

  const tooltipText = isConfirmEmpty
    ? 'Enter confirm password'
    : !isMatch
    ? 'Passwords do not match'
    : !isPasswordValid
    ? 'Password must be at least 8 characters, include 1 uppercase letter, 1 number and 1 special character (@ # $ % &)'
    : 'Passwords match'

  return (
    <div className='space-y-5'>
      <div className='space-y-2'>
        <AppInput
          label='New Password'
          type='password'
          value={newPassword}
          onChange={e => onNewPasswordChange(e.target.value)}
          placeholder='Enter new password'
        />
      </div>

      <div className='space-y-2 relative'>
          <AppInput
            label="Confirm Password"
            type='password'
            value={confirmPassword}
            onChange={e => onConfirmPasswordChange(e.target.value)}
            placeholder='Re-enter password'
            rightSlot={
              <div className='relative group flex items-center'>
                <CircleAlert className={`h-5 w-5 ${iconColor}`} />

                <div className='absolute left-full top-1/2 -translate-y-1/2 ml-2 hidden group-hover:block z-50'>
                  <div className='bg-gray-900 text-white text-xs px-3 py-1 rounded whitespace-nowrap'>
                    {tooltipText}
                  </div>
                </div>
              </div>
            }
          />
      </div>
    </div>
  )
}
