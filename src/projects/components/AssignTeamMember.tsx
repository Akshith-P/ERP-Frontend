import { AppInput } from '@/components/common/AppInput'
import { AppButton } from '@/components/common/AppButton'

export default function AssignTeamMember() {
  return (
    <div className='border border-border rounded-default p-5 space-y-4'>
      <div className='flex justify-between items-center'>
        <h2 className='font-medium text-gray-900'>Assign Team Members</h2>
        <AppButton variant='outline-primary' fullWidth={false}>
          Add Member
        </AppButton>
      </div>

      <AppInput placeholder='Search for team members' />
    </div>
  )
}
