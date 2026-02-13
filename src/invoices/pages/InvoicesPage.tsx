import { useState } from 'react'
import {
  DataTableToolbar,
  DataTablePagination
} from '@/components/common/table'
import AppDataTable from '@/components/common/AppTable'
import type { DataTableColumn } from '@/components/common/table/types'
import { Card, CardContent } from '@/components/ui/card'
import { FileText, Receipt, Clock, CircleCheck } from 'lucide-react'

export default function InvoicesPage() {
  const PAGE_SIZE = 6
  const [page, setPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')

  /* ---------------- TABLE COLUMNS ---------------- */

  const columns: DataTableColumn<any>[] = [
    { key: 'project_id', header: 'Project ID', render: row => row.project_id },
    { key: 'project_name', header: 'Project Name', render: row => row.project_name },
    { key: 'invoice_count', header: 'No Of Invoices', render: row => row.invoice_count },
    { key: 'raised', header: 'Raised Invoices', render: row => row.raised },
    { key: 'milestone', header: 'Milestones %', render: row => row.milestone },
    { key: 'last_invoice', header: 'Last Invoice', render: row => row.last_invoice },
    { key: 'status', header: 'Status', render: row => row.status },
    { key: 'details', header: 'Details', render: row => row.details }
  ]

  const data: any[] = []

  const filteredData = data.filter(row =>
    Object.values(row).some(value =>
      String(value).toLowerCase().includes(searchTerm.toLowerCase())
    )
  )

  const totalPages = Math.ceil(filteredData.length / PAGE_SIZE)

  return (
    <div className='space-y-6'>

      {/* ================= HEADER ================= */}

      <div>
        <h2 className='text-xl font-semibold text-gray-900'>
          Invoices
        </h2>
        <p className='text-sm text-muted-foreground'>
          Overview of all employees and details
        </p>
      </div>

      {/* ================= SUMMARY CARDS ================= */}

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>

        {/* Total Invoices */}
        <Card className='rounded-xl shadow-sm'>
          <CardContent className='flex justify-between items-center'>
            <div>
              <p className='text-sm font-medium'>Total Invoices</p>
              <p className='text-xl font-semibold mt-2'>18</p>
              <p className='text-xs text-muted-foreground mt-1'>
                Across all the projects
              </p>
            </div>

            <div className='h-10 w-10 rounded-lg bg-indigo-600 flex items-center justify-center'>
              <FileText className='h-5 w-5 text-white' />
            </div>
          </CardContent>
        </Card>

        {/* Total Raised */}
        <Card className='rounded-xl shadow-sm'>
          <CardContent className='flex justify-between items-center'>
            <div>
              <p className='text-sm font-medium'>Total Invoices Raised</p>
              <p className='text-xl font-semibold mt-2'>10</p>
              <p className='text-xs text-muted-foreground mt-1'>
                56% Total
              </p>
            </div>

            <div className='h-10 w-10 rounded-lg bg-indigo-600 flex items-center justify-center'>
              <Receipt className='h-5 w-5 text-white' />
            </div>
          </CardContent>
        </Card>

        {/* Pending */}
        <Card className='rounded-xl shadow-sm'>
          <CardContent className='flex justify-between items-center'>
            <div>
              <p className='text-sm font-medium'>Total Pending Invoices</p>
              <p className='text-xl font-semibold mt-2'>6</p>
              <p className='text-xs text-muted-foreground mt-1'>
                Action required
              </p>
            </div>

            <div className='h-10 w-10 rounded-lg bg-indigo-600 flex items-center justify-center'>
              <Clock className='h-5 w-5 text-white' />
            </div>
          </CardContent>
        </Card>

        {/* Paid */}
        <Card className='rounded-xl shadow-sm'>
          <CardContent className='flex justify-between items-center'>
            <div>
              <p className='text-sm font-medium'>Paid Invoices</p>
              <p className='text-xl font-semibold mt-2'>4</p>
              <p className='text-xs text-muted-foreground mt-1'>
                Collected successfully
              </p>
            </div>

            <div className='h-10 w-10 rounded-lg bg-indigo-600 flex items-center justify-center'>
              <CircleCheck className='h-5 w-5 text-white' />
            </div>
          </CardContent>
        </Card>

      </div>

      {/* ================= TABLE ================= */}

      <DataTableToolbar
        title='Invoices List View'
        searchPlaceholder='Search'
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
          totalPages={totalPages || 1}
          onPageChange={setPage}
        />
      </div>

    </div>
  )
}