import AppDataTable from '@/components/common/AppTable'
import { DataTablePagination } from '@/components/common/table'
import type { DataTableColumn } from '@/components/common/table/types'
import { useState } from 'react'

export default function EmployeeCostTable () {
  const [page, setPage] = useState(1)  

  const columns: DataTableColumn<any>[] = [
    {
      key: 'employee_id',
      header: 'Employee ID',
      render: row => row.employee_id
    },
    {
      key: 'employee_name',
      header: 'Employee Name',
      render: row => row.employee_name
    },
    { key: 'hour', header: 'Hour', render: row => row.hour },
    { key: 'cost', header: 'Cost of Project', render: row => row.cost }
  ]

  const data: any[] = []
 

  return (
    <div className='space-y-4'>
      <h3 className='font-medium'>Employee Cost Calculations</h3>

      <div className='bg-white border border-border rounded-xl p-4 space-y-4'>
        <AppDataTable columns={columns} data={data} />

        <DataTablePagination
          page={page}
          totalPages={1}
          onPageChange={setPage}
        />
      </div>

      <div className='flex justify-between font-medium border border-border rounded-xl p-4'>
        <span>Sub Total Of cost of Employees</span>
        <span>₹0</span>
      </div>
    </div>
  )
}
