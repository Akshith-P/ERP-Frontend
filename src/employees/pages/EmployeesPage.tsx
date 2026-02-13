import {
  DataTableToolbar,
  DataTablePagination
} from '@/components/common/table'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip'
import AppBadge from '@/components/common/AppBadge'
import { AppButton } from '@/components/common/AppButton'
import {  Eye, EyeOff } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { disableEmployeeById, getEmployees } from '../services/employeeService'
import { AppToast } from '@/components/common/AppToast'
import type { EmployeeListItem } from '../types/employee'
import type { DataTableColumn } from '@/components/common/table/types'
import AppDataTable from '@/components/common/AppTable'
import ConfirmDialog from '@/components/common/ConfirmDialog'
import { useMasterData } from '@/master-data/context/MasterDataContext'
import EmployeeAction from '../components/EmployeeAction'
import AppLoader from '@/components/common/AppLoader'
import { useAuth } from '@/auth/hooks/useAuth'

export default function EmployeesPage () {
  const navigate = useNavigate()
  const { departments, designations, systemRoles } = useMasterData()
  const [selectedFilters, setSelectedFilters] = useState<
    Record<string, string[]>
  >({
    systemRole: [],
    designations: [],
    department: []
  })
  const [employees, setEmployees] = useState<EmployeeListItem[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [deleteEmployeeId, setDeleteEmployeeId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const { user } = useAuth()
  const currentActiveEmployeeId = user?.employeeId
  
  const PAGE_SIZE = 6

  const filterGroups = [
    {
      label: 'System Roles',
      key: 'systemRole',
      options: systemRoles ?? []
    },
    {
      label: 'Custom Roles',
      key: 'designations',
      options: designations ?? []
    },
    {
      label: 'Department',
      key: 'department',
      options: departments ?? []
    }
  ]

  const columns: DataTableColumn<EmployeeListItem>[] = [
    {
      key: 'employee_id',
      header: 'Employee ID',
      render: emp => emp.employee_id
    },
    {
      key: 'name',
      header: 'Name',
      render: emp => emp.name
    },
    {
      key: 'department',
      header: 'Department',
      render: emp => <AppBadge label={emp.department} variant='department-it' />
    },
    {
      key: 'role',
      header: 'Role',
      render: emp => {
        const unifiedRole = emp.system_role ?? emp.designation
        return <AppBadge label={unifiedRole} variant='default' />
      }
    },
    {
      key: 'email',
      header: 'Email',
      render: emp => emp.email
    },
    {
      key: 'action',
      header: 'Action',
      render: emp => (
        <EmployeeAction
          employee={emp}
          currentUserEmployeeId={currentActiveEmployeeId}
          onEdit={id =>
            navigate(`/hr/employees/${encodeURIComponent(id)}/edit`)
          }
          onDelete={id => setDeleteEmployeeId(id)}
        />
      )
    },

    {
      key: 'details',
      header: 'Details',
      render: emp => {
        const canView =
          emp.system_role === 'Developer' ||
          emp.system_role === 'Project Manager'

        return canView ? (
          <button
            onClick={() =>
              navigate(
                `/hr/employees/${encodeURIComponent(emp.employee_id)}/view`
              )
            }
            className='inline-flex items-center gap-2 text-primary font-medium text-sm hover:underline transition'
          >
            <Eye size={18} />
            View
          </button>
        ) : (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <span className='inline-flex items-center gap-2 text-primary font-medium text-sm hover:underline transition'>
                  <EyeOff size={18} />
                  View
                </span>
              </TooltipTrigger>
              <TooltipContent>
                <p>Employee details are unavailable for this role</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )
      }
    }
  ]

  const fetchEmployees = async () => {
    try {
      const data = await getEmployees()
      setEmployees(data)
    } catch {
      AppToast.error('Failed to load employees')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEmployees()
  }, [])

  const handleConfirmDelete = async () => {
    if (!deleteEmployeeId) return

    try {
      setDeleting(true)

      await disableEmployeeById(deleteEmployeeId)

      AppToast.success('Employee disabled successfully')

      await fetchEmployees()
    } catch (err: any) {
      const raw = err.response?.data?._server_messages

      if (raw) {
        try {
          const messagesArray = JSON.parse(raw)
          const messageObj = JSON.parse(messagesArray[0])

          AppToast.error(messageObj.message || 'Failed to disable employee')
        } catch {
          AppToast.error('Failed to disable employee')
        }
      } else {
        AppToast.error(
          err.response?.data?.message || 'Failed to disable employee'
        )
      }
    } finally {
      setDeleting(false)
      setDeleteEmployeeId(null)
    }
  }

  const filteredEmployees = employees
    .filter(emp =>
      Object.values(emp).some(value =>
        String(value).toLowerCase().includes(searchTerm.toLowerCase())
      )
    )
    .filter(emp => {
      const roleMatch =
        selectedFilters.systemRole.length === 0 &&
        selectedFilters.designations.length === 0
          ? true
          : selectedFilters.systemRole.includes(emp.system_role ?? '') ||
            selectedFilters.designations.includes(emp.designation)

      const departmentMatch =
        selectedFilters.department.length === 0
          ? true
          : selectedFilters.department.includes(emp.department)

      return roleMatch && departmentMatch
    })

  const totalItems = filteredEmployees.length
  const totalPages = Math.ceil(totalItems / PAGE_SIZE)

  const paginatedEmployees = filteredEmployees.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  )

  if (loading) {
    return <AppLoader text='Loading employees…' />
  }

  return (
    <div className='space-y-6'>
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-lg font-semibold text-gray-900'>Employees</h1>
          <p className='text-sm text-gray-500'>
            Overview of all employees and details
          </p>
        </div>

        <AppButton
          fullWidth={false}
          className='px-5'
          onClick={() => navigate('/hr/employees/create')}
        >
          + Create Employee
        </AppButton>
      </div>

      <DataTableToolbar
        title='Employees List View'
        searchPlaceholder='Search Employees'
        searchValue={searchTerm}
        onSearchChange={value => {
          setSearchTerm(value)
          setPage(1)
        }}
        filters={filterGroups}
        selectedFilters={selectedFilters}
        onFilterChange={(key, value) => {
          setSelectedFilters(prev => ({
            ...prev,
            [key]: value
          }))
          setPage(1)
        }}
      />

      <div className='bg-white border border-border rounded-xl p-4 space-y-4'>
        <AppDataTable columns={columns} data={paginatedEmployees} />
        {filteredEmployees.length > PAGE_SIZE && (
          <DataTablePagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        )}
      </div>
      <ConfirmDialog
        open={!!deleteEmployeeId}
        title='Disable Employee'
        description='This action will disable the employee account. The user will no longer be able to log in.'
        confirmLabel='Disable'
        loading={deleting}
        onCancel={() => setDeleteEmployeeId(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}