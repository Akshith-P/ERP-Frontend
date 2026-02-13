import { useState } from 'react'
import {
  DataTableToolbar,
  DataTablePagination
} from '@/components/common/table'
import AppDataTable from '@/components/common/AppTable'
import type { DataTableColumn } from '@/components/common/table/types'
import { Card, CardContent } from '@/components/ui/card'
import { Wallet, Activity, TrendingUp, CircleCheck } from 'lucide-react'

export default function BudgetPage() {
  const PAGE_SIZE = 6
  const [page, setPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')


  const columns: DataTableColumn<any>[] = [
    { key: 'project_id', header: 'Project ID', render: row => row.project_id },
    { key: 'project_name', header: 'Project Name', render: row => row.project_name },
    { key: 'deal_size', header: 'Deal Size', render: row => row.deal_size },
    { key: 'allocated', header: 'Allocated', render: row => row.allocated },
    { key: 'used', header: 'Used', render: row => row.used },
    { key: 'remaining', header: 'Remaining', render: row => row.remaining },
    { key: 'status', header: 'Status', render: row => row.status },
    { key: 'action', header: 'Action', render: () => null },
    { key: 'details', header: 'Details', render: () => null }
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

        <div>
          <h2 className='text-xl font-semibold text-gray-900'>
            Budget Management
          </h2>
          <p className='text-sm text-muted-foreground'>
            Overview of all employees and details
          </p>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>

          <Card className='rounded-xl shadow-sm'>
            <CardContent className='flex justify-between items-center'>
              <div>
                <p className='text-sm font-medium'>Total Deal Size</p>
                <p className='text-xl font-semibold mt-2'>₹4,450,000</p>
                <p className='text-xs text-muted-foreground mt-1'>On Track</p>
              </div>

              <div className='h-10 w-10 rounded-lg bg-indigo-600 flex items-center justify-center'>
                <Wallet className='h-5 w-5 text-white' />
              </div>
            </CardContent>
          </Card>

          <Card className='rounded-xl shadow-sm'>
            <CardContent className='flex justify-between items-center'>
              <div>
                <p className='text-sm font-medium'>Overall Budget Status</p>
                <p className='text-xl font-semibold mt-2'>Healthy</p>
                <p className='text-xs text-muted-foreground mt-1'>On Track</p>
              </div>

              <div className='h-10 w-10 rounded-lg bg-indigo-600 flex items-center justify-center'>
                <CircleCheck className='h-5 w-5 text-white' />
              </div>
            </CardContent>
          </Card>

        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>

          <Card className='rounded-xl shadow-sm'>
            <CardContent className='flex justify-between items-center'>
              <div>
                <p className='text-sm font-medium'>Total Budget</p>
                <p className='text-xl font-semibold mt-2'>₹2,450,000</p>
                <p className='text-xs text-muted-foreground mt-1'>FY 2025</p>
              </div>

              <div className='h-10 w-10 rounded-lg bg-indigo-600 flex items-center justify-center'>
                <TrendingUp className='h-5 w-5 text-white' />
              </div>
            </CardContent>
          </Card>

          <Card className='rounded-xl shadow-sm'>
            <CardContent className='space-y-2'>
              <div className='flex justify-between items-center'>
                <p className='text-sm font-medium'>Utilized Budget</p>
                <div className='h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center'>
                  <Activity className='h-4 w-4 text-white' />
                </div>
              </div>

              <div className='w-full bg-gray-200 rounded-full h-2'>
                <div className='bg-indigo-600 h-2 rounded-full w-[75%]' />
              </div>

              <p className='text-sm font-semibold'>₹1,823,400</p>
              <p className='text-xs text-muted-foreground'>74% Utilized</p>
            </CardContent>
          </Card>

          <Card className='rounded-xl shadow-sm'>
            <CardContent className='flex justify-between items-center'>
              <div>
                <p className='text-sm font-medium'>Remaining Balance</p>
                <p className='text-xl font-semibold mt-2'>₹626,600</p>
                <p className='text-xs text-muted-foreground mt-1'>26% Available</p>
              </div>

              <div className='h-10 w-10 rounded-lg bg-indigo-600 flex items-center justify-center'>
                <Wallet className='h-5 w-5 text-white' />
              </div>
            </CardContent>
          </Card>

        </div>
   

      <DataTableToolbar
        title='Budget List View'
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
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>

    </div>
  )
}
