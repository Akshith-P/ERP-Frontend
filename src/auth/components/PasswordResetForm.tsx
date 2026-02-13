import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppButton } from '@/components/common/AppButton'
import { AppToast } from '@/components/common/AppToast'
import PasswordFields from '@/components/common/PasswordFields'
import { resetPasswordWithToken } from '@/auth/services/authService'
import { isValidPassword } from '@/auth/utils/passwordValidator'

export default function PasswordResetForm () {
  const navigate = useNavigate()

  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [saving, setSaving] = useState(false)

  const isMatch =
    newPassword.length > 0 && newPassword === confirmPassword

  const isPasswordValid = isValidPassword(newPassword)

  const handleSave = async () => {
    if (!isMatch || !isPasswordValid) return

    try {
      setSaving(true)
      await resetPasswordWithToken(newPassword)

      AppToast.success('Password has been reset successfully')
      navigate('/login', { replace: true })
    } catch {
      AppToast.error('Failed to reset password')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="w-full max-w-md space-y-6">
      <div className="space-y-1 text-center">
        <h2 className="text-lg font-semibold text-gray-900">
          Reset Password
        </h2>
        <p className="text-sm text-gray-500">
          Please enter a new password for your account
        </p>
      </div>

      <PasswordFields
        newPassword={newPassword}
        confirmPassword={confirmPassword}
        onNewPasswordChange={setNewPassword}
        onConfirmPasswordChange={setConfirmPassword}
        isMatch={isMatch}
        isPasswordValid={isPasswordValid}
      />

      <div className="pt-2 flex justify-end">
        <AppButton
          variant="primary"
          loading={saving}
          disabled={!isMatch || !isPasswordValid}
          onClick={handleSave}
        >
          Save Password
        </AppButton>
      </div>
    </div>
  )
}