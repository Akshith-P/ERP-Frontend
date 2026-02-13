import { SquarePen } from 'lucide-react'
import { AppButton } from '@/components/common/AppButton'
import { useNavigate } from 'react-router-dom'
import type { UserProfile } from '../types/profile'

interface Props {
  profile: UserProfile
}

export default function ProfileHeader ({ profile }: Props) {
  const navigate = useNavigate()
  return (
    <div className='flex items-center justify-between'>
      <h1 className='text-xl font-semibold text-gray-900'>Profile Details</h1>  
      <AppButton
        variant='outline-primary'
        fullWidth={false}
        onClick={() => navigate('/profile/edit', { state: { profile } })}
      >
        <SquarePen className='h-4 w-4' />
        Edit Profile
      </AppButton>
    </div>
  )
}
