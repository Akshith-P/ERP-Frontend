import { AppButton } from '@/components/common/AppButton'
import { useState } from 'react'
import ResetPasswordModal from './ResetPasswordModal'

export default function ResetPasswordCard () {
  const [open, setOpen] = useState(false)
  return (
    <div className='bg-white border border-border rounded-default p-6'>
      <h3 className='text-sm font-semibold text-gray-900 mb-6'>
        Reset Password
      </h3>
      <div className='flex justify-between'>
        <div className='flex flex-col justify-between'>
          <div className='space-y-2'>
            <p className='text-sm font-semibold text-gray-900'>
              Update Account Password
            </p>
            <p className='text-sm text-gray-500'>
              Create a new password to keep your account secure and continue
              accessing your data safely.
            </p>
          </div>
        </div>
        <AppButton
          variant='outline-primary'
          fullWidth={false}
          onClick={() => setOpen(true)}
        >
          Reset Password
        </AppButton>
        <ResetPasswordModal open={open} onClose={() => setOpen(false)} />
      </div>
    </div>
  )
}
