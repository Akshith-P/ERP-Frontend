import AppDataTable from '@/components/common/AppTable'
import { DataTablePagination, DataTableToolbar } from '@/components/common/table'
import type { DataTableColumn } from '@/components/common/table/types'
import { useState } from 'react'

export default function PaymentMilestoneTable () {
    const [page, setPage] = useState(1)
    const [searchTerm, setSearchTerm] = useState('')
    const PAGE_SIZE = 6
    const data: any[] = []
    const filteredData = data.filter(row =>
    Object.values(row).some(value =>
      String(value).toLowerCase().includes(searchTerm.toLowerCase())
    )
  )

  const totalPages = Math.ceil(filteredData.length / PAGE_SIZE)

  const columns: DataTableColumn<any>[] = [
    { key: 'no', header: 'No', render: row => row.no },
    { key: 'milestone', header: 'Milestone', render: row => row.milestone },
    { key: 'amount', header: 'Amount', render: row => row.amount },
    { key: 'due_date', header: 'Due Date', render: row => row.due_date },
    { key: 'status', header: 'Status', render: row => row.status },
    { key: 'invoice', header: 'Raise Invoice', render: row => row.invoice }
  ]

  return (
    <div className='space-y-4'>
      <DataTableToolbar
              title='Payment Milestones'
              searchPlaceholder='Search Payments'
              searchValue={searchTerm}
              onSearchChange={value => {
                setSearchTerm(value)
                setPage(1)
              }}
            />
        <div className='bg-white border border-border rounded-xl p-4 space-y-4'>
      <AppDataTable columns={columns} data={[]} />
      <DataTablePagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
      </div>
    </div>
  )
}
