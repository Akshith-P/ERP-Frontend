import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import EmployeeForm from '@/employees/components/EmployeeForm'
import { createEmployee } from '@/employees/services/employeeService'
import { AppToast } from '@/components/common/AppToast'
import {
  mapFormToCreatePayload,
  type EmployeeFormState
} from '@/employees/types/employee'
import AppLoader from '@/components/common/AppLoader'

export default function CreateEmployeePage () {
  const navigate = useNavigate()
  const [saving, setSaving] = useState(false)

  const handleCreate = async (form: EmployeeFormState) => {
    try {
      setSaving(true)

      const payload = mapFormToCreatePayload(form)
      await createEmployee(payload)

      AppToast.success('Employee created successfully')
      navigate('/hr/employees')
    } catch (err) {
      AppToast.error(
        err instanceof Error ? err.message : 'Failed to create employee'
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <EmployeeForm
        mode='create'
        saving={saving}
        onSubmit={handleCreate}
        onCancel={() => navigate('/hr/employees')}
      />

      {saving && <AppLoader text='Creating employee…' />}
    </>
  )
}
