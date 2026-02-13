import { Bell } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/auth/hooks/useAuth'
import { resolvePrimaryRole } from '@/auth/utils/roleResolver'
import UserAvatar from '@/components/common/UserAvatar'
import { ROLE_LABEL_MAP } from '@/auth/constants/roles'

export default function Header () {
  const { user, roles } = useAuth()
  const navigate = useNavigate()
  const roleGroup = resolvePrimaryRole(roles)

  const roleLabel = roleGroup ? ROLE_LABEL_MAP[roleGroup] : ''

  return (
    <header className='h-16 bg-white border-b border-gray-200 flex items-center justify-end px-6 gap-6'>
      <button className='relative text-gray-900 hover:text-gray-700 transition'>
        <Bell className='h-5 w-5' />
      </button>

      <div
        onClick={() => navigate('/profile')}
        className='flex items-center gap-3 cursor-pointer'
      >
        <UserAvatar fullName={user?.fullName} imageUrl={user?.avatarUrl} />

        <div className='flex flex-col text-left leading-tight'>
          <span className='text-sm font-bold text-gray-800'>
            {user?.fullName ?? 'User'}
          </span>
          <span className='text-xs text-gray-500'>{roleLabel}</span>
        </div>
      </div>
    </header>
  )
}
