import LoginHero from '../components/LoginHero'
import { useSearchParams } from 'react-router-dom'
import LoginForm from '@/auth/components/LoginForm'
import PasswordResetForm from '@/auth/components/PasswordResetForm'

export default function LoginPage () {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('key') || searchParams.get('token')

  return (
    <div className='min-h-screen grid grid-cols-1 lg:grid-cols-2 p-6 gap-6'>
      <LoginHero />
      <div className='flex items-center justify-center p-8'>
       {token ? <PasswordResetForm /> : <LoginForm />}
      </div>
    </div>
  )
}
