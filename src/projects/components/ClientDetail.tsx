import { AppInput } from '@/components/common/AppInput'
import AppSelect from '@/components/common/AppSelect'

export default function ClientDetail() {
  return (
    <div className='border border-border rounded-default p-5 space-y-6'>
      <h2 className='font-medium text-gray-900'>Client Details</h2>

      <div className='grid grid-cols-2 gap-x-6 gap-y-5'>
        <AppSelect
          label='Client Name'
          placeholder='Select client'
          options={{ default: [] }}
        />
        <AppInput label='Phone Number' placeholder='Enter phone number' />
        <AppInput label='GST Number' placeholder='Enter GST Number' />
        <AppInput label='Email ID' placeholder='Enter email ID' />
        <AppSelect
          label='Location'
          placeholder='India'
          options={{ default: [] }}
        />
      </div>
    </div>
  )
}
