import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import { SIDEBAR_CONFIG } from './sidebar.config'
import { useAuth } from '@/auth/hooks/useAuth'
import { resolvePrimaryRole } from '@/auth/utils/roleResolver'
import Header from './Header'
import { MasterDataProvider } from '@/master-data/context/MasterDataContext'

export default function AppLayout () {
  const { roles } = useAuth()

  const roleGroup = resolvePrimaryRole(roles)

  return (
    <MasterDataProvider>
    <div className='flex h-screen overflow-hidden'>
      {roleGroup && <Sidebar items={SIDEBAR_CONFIG[roleGroup]} />}
      <div className='flex flex-col flex-1 overflow-hidden'>
        <Header />
        <main className='flex-1 overflow-y-auto bg-gray-50 p-6'>
          <Outlet />
        </main>
      </div>
    </div>
    </MasterDataProvider>
  )
}
