import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { AppButton } from '@/components/common/AppButton'
import {
  DataTableToolbar,
  DataTablePagination
} from '@/components/common/table'
import AppDataTable from '@/components/common/AppTable'
import type { DataTableColumn } from '@/components/common/table/types'
import {
  FolderKanban,
  IndianRupee,
  Activity,
  ShieldCheck,
  Plus
} from 'lucide-react'

export default function ProjectPage () {
  const navigate = useNavigate()

  const PAGE_SIZE = 6
  const [page, setPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')

  const data: any[] = []

  const columns: DataTableColumn<any>[] = [
    { key: 'project_id', header: 'Project ID', render: row => row.project_id },
    {
      key: 'project_name',
      header: 'Project Name',
      render: row => row.project_name
    },
    { key: 'pm', header: 'PM', render: row => row.pm },
    { key: 'deal_size', header: 'Deal Size', render: row => row.deal_size },
    { key: 'domain', header: 'Domain', render: row => row.domain },
    { key: 'status', header: 'Status', render: row => row.status },
    { key: 'action', header: 'Action', render: () => null },
    { key: 'details', header: 'Details', render: () => null }
  ]

  const filteredData = data.filter(row =>
    Object.values(row).some(value =>
      String(value).toLowerCase().includes(searchTerm.toLowerCase())
    )
  )

  const totalPages = Math.ceil(filteredData.length / PAGE_SIZE)

  const paginatedData = filteredData.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  )

  return (
    <div className='space-y-6'>
      <div className='bg-white border border-border rounded-2xl p-6 space-y-6'>
        <div className='flex items-start justify-between'>
          <div>
            <h2 className='text-xl font-semibold text-gray-900'>
              Our Projects
            </h2>
            <p className='text-sm text-muted-foreground mt-1'>
              Overview of all employees and details
            </p>
          </div>

          <AppButton
            variant='primary'
            fullWidth={false}
            className='px-5 h-10 shrink-0'
            onClick={() => navigate('/hr/projects/create')}
          >
            <Plus className='h-4 w-4 mr-2' />
            Create Project
          </AppButton>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
          <Card className='rounded-xl shadow-sm'>
            <CardContent className='flex flex-col justify-between h-full space-y-4'>
              <div className='flex justify-between items-center'>
                <p className='text-sm font-semibold'>Total Projects</p>
                <div className='h-9 w-9 rounded-lg bg-primary flex items-center justify-center'>
                  <FolderKanban className='h-4 w-4 text-white' />
                </div>
              </div>
                <p className='text-2xl font-bold'>0</p>
                <p className='text-xs text-muted-foreground'>0 Active</p>
            </CardContent>
          </Card>

          <Card className='rounded-xl shadow-sm'>
            <CardContent className='flex flex-col justify-between h-full space-y-4'>
              <div className='flex justify-between items-center'>
                <p className='text-sm font-semibold'>Total Deal Value</p>
                <div className='h-9 w-9 rounded-lg bg-primary flex items-center justify-center'>
                  <IndianRupee className='h-4 w-4 text-white' />
                </div>
              </div>
                <p className='text-2xl font-bold'>₹0</p>
                <p className='text-xs text-muted-foreground'>₹0 Active</p>
            </CardContent>
          </Card>

          <Card className='rounded-xl shadow-sm'>
            <CardContent className='flex flex-col justify-between h-full'>
              <div className='flex justify-between items-center'>
                <p className='text-sm font-semibold'>Total Project Status</p>
                <div className='h-9 w-9 rounded-lg bg-primary flex items-center justify-center'>
                  <Activity className='h-4 w-4 text-white' />
                </div>
              </div>
              <div className='mt-4 text-xs space-y-1 text-muted-foreground'>
                <p>0 Completed</p>
                <p>0 In Progress</p>
                <p>0 On Hold</p>
                <p>0 Not Started</p>
              </div>
            </CardContent>
          </Card>

          <Card className='rounded-xl shadow-sm'>
            <CardContent className='flex flex-col justify-between h-full'>
              <div className='flex justify-between items-center'>
                <p className='text-sm font-semibold'>Project Health</p>
                <div className='h-9 w-9 rounded-lg bg-primary flex items-center justify-center'>
                  <ShieldCheck className='h-4 w-4 text-white' />
                </div>
              </div>
              <div className='mt-4 text-xs space-y-1 text-muted-foreground'>
                <p>0% Healthy</p>
                <p>0% At Risk</p>
                <p>0% Critical</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <DataTableToolbar
        title='Projects List View'
        searchPlaceholder='Search'
        searchValue={searchTerm}
        onSearchChange={value => {
          setSearchTerm(value)
          setPage(1)
        }}
      />

      <div className='bg-white border border-border rounded-xl p-4 space-y-4'>
        <AppDataTable columns={columns} data={paginatedData} />

        <DataTablePagination
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>
    </div>
  )
}
