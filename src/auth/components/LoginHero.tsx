import loginBg from '@/assets/loginBG.jpg'
import logo from '@/assets/indo-sakura-logo.svg'
export default function LoginHero () {
  return (
    <div
      className='hidden lg:flex flex-col justify-between p-12 text-white bg-cover bg-center rounded-xl'
      style={{ backgroundImage: `url(${loginBg})` }}
    >
      <div className='flex items-center gap-3'>
        <img src={logo} alt='Indo-Sakura Logo' className='h-20 w-auto' />
      </div>
      <div>
        <h2 className='text-3xl font-bold leading-tight'>
          Powering Smarter Business <br /> Operations End-to-End
        </h2>
        <p className='mt-4 text-white/80 max-w-md'>
          Manage workflows, teams, and data seamlessly with a unified ERP
          platform.
        </p>
      </div>
    </div>
  )
}
