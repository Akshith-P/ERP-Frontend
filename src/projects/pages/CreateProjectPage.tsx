import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppButton } from '@/components/common/AppButton'
import ProjectField from '../components/ProjectField'
import MiscellaneousAmount from '../components/MiscellaneousAmount'
import ClientDetail from '../components/ClientDetail'
import AssignTeamMember from '../components/AssignTeamMember'
import PaymentMilestone from '../components/PaymentMilestone'


export default function CreateProjectPage() {
  const navigate = useNavigate()
  const [saving] = useState(false)

  return (
    <div className='bg-white border border-border rounded-default p-6 space-y-8'>
      
      <div>
        <h1 className='text-lg font-semibold text-gray-900'>
          Create Project
        </h1>
        <p className='text-sm text-gray-500'>
          Overview of all employees and details
        </p>
      </div>

      <ProjectField />
      <MiscellaneousAmount />
      <ClientDetail />
      <AssignTeamMember />
      <PaymentMilestone />

      <div className='flex justify-end gap-4 pt-6'>
        <AppButton
          variant='outline-primary'
          fullWidth={false}
          onClick={() => navigate('/hr/projects')}
          className='px-12'
        >
          Cancel
        </AppButton>

        <AppButton
          variant='primary'
          fullWidth={false}
          loading={saving}
          className='px-6'
        >
          Create Project
        </AppButton>
      </div>
    </div>
  )
}
