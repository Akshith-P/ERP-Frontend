import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import EmployeeForm from '@/employees/components/EmployeeForm'
import { AppToast } from '@/components/common/AppToast'
import {
  getEmployeeById,
  updateEmployee
} from '@/employees/services/employeeService'
import type {
  EmployeeDetails,
  EmployeeFormState
} from '@/employees/types/employee'
import EmployeeFormSkeleton from '@/employees/components/EmployeeFormSkeleton'
import AppLoader from '@/components/common/AppLoader'

export default function EmployeeEditPage() {
  
  const { employeeId } = useParams<{ employeeId: string }>()
  const navigate = useNavigate()

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState<
    Partial<EmployeeFormState> | undefined
  >(undefined)

  const decodedEmployeeId = employeeId ? decodeURIComponent(employeeId) : ''

  const normalizeGender = (
    gender: string | null | undefined
  ): 'Male' | 'Female' | 'Prefer not to say' | undefined => {
    if (
      gender === 'Male' ||
      gender === 'Female' ||
      gender === 'Prefer not to say'
    ) {
      return gender
    }
    return 'Prefer not to say'
  }

  useEffect(() => {
    const loadEmployee = async () => {
      try {
        if (!decodedEmployeeId) return

        const data: EmployeeDetails = await getEmployeeById(decodedEmployeeId)

        const [firstName, ...lastNameParts] = data.name.split(' ')

        setFormData({
          firstName,
          lastName: lastNameParts.join(' '),
          employeeId: data.employee_id,
          email: data.email ?? '',
          department: data.department,
          designation: data.designation ?? '',
          custom_system_role: data.system_role ?? '',
          gender: normalizeGender(data.gender),
          ctc: data.ctc ? String(data.ctc) : ''
        })

        AppToast.success('Employee fetched successfully')
      } catch {
        AppToast.error('Failed to load employee details')
      } finally {
        setLoading(false)
      }
    }

    loadEmployee()
  }, [decodedEmployeeId])

  const handleUpdate = async (form: EmployeeFormState) => {
    try {
      setSaving(true)

      await updateEmployee(decodedEmployeeId, {
        first_name: form.firstName,
        last_name: form.lastName,
        department: form.department,
        designation: form.designation,
        custom_system_role: form.custom_system_role || undefined,
        gender: form.gender,
        ctc: form.ctc ? Number(form.ctc) : undefined
      })

      AppToast.success('Employee updated successfully')
      navigate('/hr/employees')
    } catch {
      AppToast.error('Failed to update employee')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <>
        <EmployeeFormSkeleton />
        <AppLoader text='Fetching employee details…' />
      </>
    )
  }

  return (
    <>
      <EmployeeForm
        mode='edit'
        initialData={formData}
        saving={saving}
        
        onSubmit={handleUpdate}
        onCancel={() => navigate('/hr/employees')}
      />

      {saving && <AppLoader text='Updating employee details…' />}
    </>
  )
}

