import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Props {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

export default function DataTablePagination ({
  page,
  totalPages,
  onPageChange
}: Props) {
  return (
    <div className='flex items-center justify-end px-2 pt-4 text-sm text-gray-600'>
      <div className='flex items-center gap-3'>
        <button
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
          className='p-2 rounded-md border disabled:opacity-40 cursor-pointer'
        >
          <ChevronLeft size={16} />
        </button>

        <span className='text-sm'>
          Page <span className='font-medium'>{page}</span> of{' '}
          <span className='font-medium'>{totalPages}</span>
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
          className='p-2 rounded-md border-2 disabled:opacity-40 cursor-pointer'
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  )
}
