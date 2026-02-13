import {
  SquarePen,
  Trash2,
  Ban
} from 'lucide-react'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip'
import { useAuth } from '@/auth/hooks/useAuth'
import type { EmployeeListItem } from '../types/employee'

interface Props {
  employee: EmployeeListItem
  currentUserEmployeeId?: string | null
  onEdit: (employeeId: string) => void
  onDelete: (employeeId: string) => void
}

export default function EmployeeAction({
  employee,
  currentUserEmployeeId,
  onEdit,
  onDelete
}: Props) {

  const { roles } = useAuth()

  const targetRole = employee.system_role ?? employee.designation
  const isSelf = employee.employee_id === currentUserEmployeeId

  const isSystemManager = roles.includes('System Manager')
  const isHRUser = roles.includes('HR User') && !isSystemManager

  let canEdit = false
  let canDelete = false

  if (isSystemManager) {
    canEdit =
      !isSelf &&
      targetRole !== 'System Manager'

    canDelete =
      !isSelf &&
      targetRole !== 'System Manager'
  }

  else if (isHRUser) {
    const allowedTargets = ['Developer', 'Project Manager']

    canEdit =
      !isSelf &&
      allowedTargets.includes(targetRole)

    canDelete =
      !isSelf &&
      allowedTargets.includes(targetRole)
  }

  return (
    <div className='flex items-center gap-3'>
      {canEdit ? (
        <button
          className='text-gray-600 hover:text-primary'
          onClick={() => onEdit(employee.employee_id)}
        >
          <SquarePen className='h-4 w-4' />
        </button>
      ) : (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <span className='text-gray-300 cursor-not-allowed'>
                <Ban className='h-4 w-4' />
              </span>
            </TooltipTrigger>
            <TooltipContent>
              <p>You are not allowed to edit this employee</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}

      {canDelete ? (
        <button
          className='text-gray-600 hover:text-red-600'
          onClick={() => onDelete(employee.employee_id)}
        >
          <Trash2 className='h-4 w-4' />
        </button>
      ) : (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <span className='text-gray-300 cursor-not-allowed'>
                <Ban className='h-4 w-4' />
              </span>
            </TooltipTrigger>
            <TooltipContent>
              <p>You are not allowed to disable this employee</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
    </div>
  )
}
