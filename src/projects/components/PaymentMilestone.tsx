import { AppInput } from '@/components/common/AppInput'
import { AppButton } from '@/components/common/AppButton'

export default function PaymentMilestone() {
  return (
    <div className='border border-border rounded-default p-5 space-y-6'>
      <div className='flex justify-between items-center'>
        <h2 className='font-medium text-gray-900'>Payment Milestones</h2>
        <AppButton variant='outline-primary' fullWidth={false}>
          Add Milestones
        </AppButton>
      </div>

      <div className='border border-border rounded-default p-5 space-y-4'>
        <h3 className='font-medium text-gray-800'>Milestone 1</h3>

        <div className='grid grid-cols-3 gap-4'>
          <AppInput label='Milestone Name' placeholder='Enter label' />
          <AppInput label='Amount (₹)' placeholder='₹ 0.00' />
          <AppInput label='Due Date' placeholder='dd-mm-yyyy' />
        </div>

        <AppInput
          label='Description'
          placeholder='Describe deliverables for this milestone'
        />
      </div>

      <div className='flex justify-end font-medium'>
        Total Milestone Amount: ₹ 0.00
      </div>
    </div>
  )
}
