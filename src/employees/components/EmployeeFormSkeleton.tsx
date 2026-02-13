export default function EmployeeFormSkeleton () {
  return (
    <div className='bg-white border border-border rounded-default p-6 animate-pulse'>
      <div className='mb-6 space-y-2'>
        <div className='h-5 w-40 bg-gray-200 rounded' />
        <div className='h-4 w-64 bg-gray-100 rounded' />
      </div>

      <div className='grid grid-cols-2 gap-x-6 gap-y-5'>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className='space-y-2'>
            <div className='h-4 w-24 bg-gray-200 rounded' />
            <div className='h-10 w-full bg-gray-100 rounded' />
          </div>
        ))}
      </div>

      <div className='mt-10 flex justify-end gap-4'>
        <div className='h-10 w-28 bg-gray-200 rounded' />
        <div className='h-10 w-36 bg-gray-300 rounded' />
      </div>
    </div>
  )
}