import { useState } from 'react'
import { AppButton } from '@/components/common/AppButton'
import { AppToast } from '@/components/common/AppToast'
import PasswordFields from '@/components/common/PasswordFields'
import { resetMyPassword } from '@/auth/services/authService'
import { isValidPassword } from '@/auth/utils/passwordValidator'

interface Props {
  open: boolean
  onClose: () => void
}

export default function ResetPasswordModal ({ open, onClose }: Props) {
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [saving, setSaving] = useState(false)

  if (!open) return null

  const isMatch =
    newPassword.length > 0 && newPassword === confirmPassword

  const isPasswordValid = isValidPassword(newPassword)

  const handleSave = async () => {
    if (!isMatch || !isPasswordValid) return

    try {
      setSaving(true)
      await resetMyPassword(newPassword)

      AppToast.success('Password updated successfully')
      onClose()
    } catch {
      AppToast.error('Failed to update password')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-default w-full max-w-md px-8 py-6">
        <div className="text-center mb-6">
          <h2 className="text-lg font-semibold text-gray-900">
            Reset Password
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Update your account password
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

        <div className="mt-8 flex justify-center gap-4">
          <AppButton
            variant="outline-primary"
            fullWidth={false}
            onClick={onClose}
            className="px-12"
          >
            Cancel
          </AppButton>

          <AppButton
            variant="primary"
            fullWidth={false}
            loading={saving}
            disabled={!isMatch || !isPasswordValid}
            onClick={handleSave}
            className="px-6"
          >
            Save Password
          </AppButton>
        </div>
      </div>
    </div>
  )
}
