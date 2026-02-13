import { AppInput } from '@/components/common/AppInput'
import AppSelect from '@/components/common/AppSelect'

export default function ProjectField () {
  return (
    <div className='space-y-6'>
      <div className='grid grid-cols-2 gap-x-6 gap-y-5'>
        <AppInput
          label='Project Name'
          placeholder='Enter project name'
          required
        />
        <AppInput label='Project ID' placeholder='Enter project ID' required />
      </div>

      <div className='space-y-2'>
        <div className='flex items-center justify-between text-sm'>
          <label className='font-medium text-gray-900'>
            Project Description
          </label>
        </div>

        <textarea
          required
          placeholder='Provide a detailed description of the project scope and objectives'
          className='w-full min-h-30 rounded-lg border bg-gray-50 px-4 py-2 text-sm
               focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500
               resize-none'
        />
      </div>

      <div className='grid grid-cols-2 gap-x-6 gap-y-5'>
        <AppSelect
          label='Domain - Industries'
          placeholder='Select Industry domain'
          options={{ default: [] }}
        />
        <AppSelect
          label='Project Type'
          placeholder='Billable or Non billable'
          options={{ default: [] }}
        />
        <AppSelect
          label='Assign PM'
          placeholder='Assign Project/Account manager'
          options={{ default: [] }}
        />
        <AppSelect
          label='Assign AM'
          placeholder='Assign Account manager'
          options={{ default: [] }}
        />
        <AppSelect
          label='Currency'
          placeholder='INR'
          options={{ default: [] }}
        />
        <AppInput label='Deal Size' placeholder='₹ 0.00' />
        <AppInput label='Approved Budget' placeholder='Enter approved budget' />
        <AppInput label='Project Start Date' placeholder='Select Start Date' />
        <AppInput label='Project End Date' placeholder='Select End Date' />
      </div>
    </div>
  )
}
