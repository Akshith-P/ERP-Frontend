import { NavLink, useLocation } from 'react-router-dom'
import type { SidebarItem } from './sidebar.config'
import { LogOut, User } from 'lucide-react'
import { useAuth } from '@/auth/hooks/useAuth'
import logo from '@/assets/indo-sakura-logo.svg'
import { resolvePrimaryRole } from '@/auth/utils/roleResolver'
import { ROLE_LABEL_MAP } from '@/auth/constants/roles'

interface Props {
  items: SidebarItem[]
}


export default function Sidebar ({ items }: Props) {
  const { logoutUser, roles } = useAuth()
  const location = useLocation()
  const roleGroup = resolvePrimaryRole(roles)
  const roleLabel = roleGroup ? ROLE_LABEL_MAP[roleGroup] : ''

  return (
    <aside className='w-64 bg-primary text-white h-screen flex flex-col shrink-0'>
      <div className='px-6 py-3 border-b border-white/70 flex flex-row gap-2.5'>
        <img src={logo} alt='Indo-Sakura' className='h-12 w-20' />
        <div className='flex flex-col justify-end'>
          <div className='text-xs h-5 border-l-3 px-2 font-bold opacity-80 flex flex-col justify-end'>
            {roleLabel}
          </div>
        </div>
      </div>

      <nav className='flex-1 px-3 py-4 space-y-1'>
        {items.map(item => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={false}
              className={() => {
                const isActive =
                  item.path === '/hr'
                    ? location.pathname === '/hr'
                    : location.pathname === item.path ||
                      location.pathname.startsWith(item.path + '/')

                return `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition
    ${
      isActive
        ? 'bg-indigo-900 text-white'
        : 'text-indigo-100 hover:bg-primary-hover'
    }`
              }}
            >
              <Icon className='h-5 w-5 shrink-0' />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className='px-3 py-4 space-y-1'>
        <NavLink
          to='/profile'
          end={false}
          className={() => {
            const isActive =
              location.pathname === '/profile' ||
              location.pathname.startsWith('/profile/')

            return `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition
      ${
        isActive
          ? 'bg-indigo-900 text-white'
          : 'text-indigo-100 hover:bg-primary-hover'
      }`
          }}
        >
          <User className='h-5 w-5 shrink-0' />
          <span>Profile</span>
        </NavLink>
        <button
          onClick={logoutUser}
          className='flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-indigo-100 cursor-pointer hover:bg-primary-hover transition'
        >
          <LogOut className='h-5 w-5' />
          Logout
        </button>
      </div>
    </aside>
  )
}
