import { useEffect, useState } from 'react'
import { getEmployeeById } from '../services/employeeService'
import type { EmployeeDetails } from '../types/employee'
import { AppToast } from '@/components/common/AppToast'
import { useNavigate, useParams } from 'react-router-dom'
import {
  DataTableToolbar,
  DataTablePagination
} from '@/components/common/table'
import AppDataTable from '@/components/common/AppTable'
import { AppButton } from '@/components/common/AppButton'
import type { DataTableColumn } from '@/components/common/table/types'
import { Card, CardContent } from '@/components/ui/card'
import { Briefcase, Layers, Mail, SquarePen, User, Wallet } from 'lucide-react'
import AppLoader from '@/components/common/AppLoader'

export default function EmployeeViewPage() {
  const navigate = useNavigate()
  const { employeeId } = useParams<{ employeeId: string }>()

  const PAGE_SIZE = 6
  const [page, setPage] = useState(1)

  const decodedEmployeeId = employeeId ? decodeURIComponent(employeeId) : ''
  const [employee, setEmployee] = useState<EmployeeDetails | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const fetchEmployee = async () => {
      if (!decodedEmployeeId) return

      try {
        const data = await getEmployeeById(decodedEmployeeId)
        setEmployee(data)
      } catch {
        AppToast.error('Failed to load employee details')
        navigate('/hr/employees', { replace: true })
      } finally {
        setLoading(false)
      }
    }

    fetchEmployee()
  }, [decodedEmployeeId])

  const columns: DataTableColumn<any>[] = [
    { key: 'project_name', header: 'Project Name', render: row => row.project_name },
    { key: 'pm', header: 'PM', render: row => row.pm },
    { key: 'type', header: 'Type', render: row => row.type },
    { key: 'allocated_hrs', header: 'Allocated Hrs', render: row => row.allocated_hrs },
    { key: 'completed_hrs', header: 'Completed Hrs', render: row => row.completed_hrs },
    { key: 'pending_hrs', header: 'Pending Hrs', render: row => row.pending_hrs },
    { key: 'status', header: 'Status', render: row => row.status }
  ]

  const data: any[] = []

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

  if (loading) {
    return <AppLoader text='Loading employee details…' />
  }

  if (!employee) {
    return null
  }

  const unifiedRole = employee.system_role ?? employee.designation

  return (
    <div className='space-y-6'>
      <div className='bg-white border border-border rounded-2xl p-6 space-y-6'>
        <div className='flex items-start justify-between'>
          <div className='flex items-center gap-6'>
            <div className='h-12 w-12 rounded-xl border border-border flex items-center justify-center bg-muted/40'>
              <User className='h-5 w-5 text-muted-foreground' />
            </div>

            <div>
              <h2 className='text-xl font-semibold text-gray-900 leading-tight'>
                {employee.name}
              </h2>
              <p className='text-sm font-semibold mt-1'>
                {employee.employee_id}
              </p>
            </div>
          </div>

          <AppButton
            variant='primary'
            fullWidth={false}
            className='px-5'
            onClick={() =>
              navigate(
                `/hr/employees/${encodeURIComponent(employee.employee_id)}/edit`
              )
            }
          >
            <SquarePen className='h-4 w-4' />
            Edit
          </AppButton>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
          <Card className='rounded-xl shadow-sm'>
            <CardContent className='flex flex-col justify-between items-start h-full'>
              <div className='flex justify-between items-center w-full'>
                <p className='text-sm font-semibold'>Department</p>
                <div className='h-9 w-9 rounded-lg bg-primary flex items-center justify-center'>
                  <Layers className='h-4 w-4 text-white' />
                </div>
              </div>
              <p className='text-sm font-medium text-gray-500 mt-2'>
                {employee.department}
              </p>
            </CardContent>
          </Card>

          <Card className='rounded-xl shadow-sm'>
            <CardContent className='flex flex-col justify-between items-start h-full'>
              <div className='flex justify-between items-center w-full'>
                <p className='text-sm font-semibold'>Role</p>
                <div className='h-9 w-9 rounded-lg bg-primary flex items-center justify-center'>
                  <Briefcase className='h-4 w-4 text-white' />
                </div>
              </div>
              <p className='text-sm font-medium text-gray-500 mt-2'>
                {unifiedRole}
              </p>
            </CardContent>
          </Card>

          <Card className='rounded-xl shadow-sm'>
            <CardContent className='flex flex-col justify-between items-start h-full'>
              <div className='flex justify-between items-center w-full'>
                <p className='text-sm font-semibold'>Employee CTC</p>
                <div className='h-9 w-9 rounded-lg bg-primary flex items-center justify-center'>
                  <Wallet className='h-4 w-4 text-white' />
                </div>
              </div>
              <p className='text-sm font-medium text-gray-500 mt-2'>
                {employee.ctc}
              </p>
            </CardContent>
          </Card>

          <Card className='rounded-xl shadow-sm'>
            <CardContent className='flex flex-col justify-between items-start h-full'>
              <div className='flex justify-between items-center w-full'>
                <p className='text-sm font-semibold'>Email</p>
                <div className='h-9 w-9 rounded-lg bg-primary flex items-center justify-center'>
                  <Mail className='h-4 w-4 text-white' />
                </div>
              </div>
              <p className='text-sm font-medium text-gray-500 mt-2 break-all'>
                {employee.email}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <DataTableToolbar
        title='Projects Working On'
        searchPlaceholder='Search Projects'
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
