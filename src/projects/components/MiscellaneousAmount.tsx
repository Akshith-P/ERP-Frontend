import { AppInput } from '@/components/common/AppInput'
import { AppButton } from '@/components/common/AppButton'

export default function MiscellaneousAmount () {
  return (
    <div className='border border-border rounded-default p-5 space-y-4'>
      <div className='flex justify-between items-center'>
        <h2 className='font-medium text-gray-900'>Miscellaneous Amounts</h2>
        <p className='text-sm font-medium'>Total : ₹ 0.00</p>
      </div>

      <div className='flex gap-4 items-end'>
        <div className='flex-1'>
          <AppInput placeholder='Enter expense type' />
        </div>

        <div className='flex-1'>
          <AppInput placeholder='Enter amount' />
        </div>

        <AppButton
          variant='outline-primary'
          fullWidth={false}
          className='px-4 h-10 shrink-0'
        >
          Add Expense
        </AppButton>
      </div>
    </div>
  )
}
