import { useEffect, useState } from 'react'
import { AppButton } from '@/components/common/AppButton'
import { AppInput } from '@/components/common/AppInput'
import { useMasterData } from '@/master-data/context/MasterDataContext'
import { type EmployeeFormState } from '@/employees/types/employee'
import AppSelect from '@/components/common/AppSelect'

type EmployeeFormMode = 'create' | 'edit'

interface EmployeeFormProps {
  mode: EmployeeFormMode
  initialData?: Partial<EmployeeFormState>
  saving?: boolean
  onSubmit: (data: EmployeeFormState) => void
  onCancel: () => void
}

export default function EmployeeForm ({
  mode,
  initialData,
  saving = false,
  onSubmit,
  onCancel
}: EmployeeFormProps) {
  const isEdit = mode === 'edit'
  const [form, setForm] = useState<EmployeeFormState>({
    firstName: '',
    lastName: '',
    employeeId: '',
    email: '',
    department: '',
    designation: '',
    custom_system_role: '',
    gender: 'Prefer not to say',
    ctc: '',
    password: ''
  })

  const {
    departments,
    designations,
    systemRoles,
    loading: masterLoading
  } = useMasterData()

  const isLoginRole = !!form.custom_system_role

  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!form.firstName.trim()) newErrors.firstName = 'First name is required'
    if (!isEdit && !form.employeeId.trim())
      newErrors.employeeId = 'Employee ID is required'

    if (!form.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = 'Invalid email format'
    }

    if (!form.department) newErrors.department = 'Department is required'
    if (!form.designation && !form.custom_system_role ) {
      newErrors.role = 'Role is required'
    }

    if (!isEdit && isLoginRole) {
      if (!form.password) {
        newErrors.password = 'Password is required'
      } else if (form.password.length < 8) {
        newErrors.password = 'Password must be at least 8 characters'
      }
    }

    if (form.ctc && Number(form.ctc) <= 0) {
      newErrors.ctc = 'CTC must be a positive number'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  useEffect(() => {
    if (initialData) {
      setForm(prev => ({ ...prev, ...initialData }))
    }
  }, [initialData])

  const handleRoleChange = (value: string) => {
    if (systemRoles.includes(value)) {
      setForm(prev => ({
        ...prev,
        designation: '',
        custom_system_role: value
      }))
    } else {
      setForm(prev => ({
        ...prev,
        designation: value,
        custom_system_role: '',
        password: ''
      }))

      setErrors(prev => {
        const updated = { ...prev }
        delete updated.password
        return updated
      })
    }
  }

  const handleSave = () => {
    if (!validate()) return
    onSubmit(form)
  }

  return (
    <div className='bg-white border border-border rounded-default p-6'>
      <div className='mb-6'>
        <h1 className='text-lg font-semibold text-gray-900'>
          {isEdit ? 'Edit Employee' : 'Create Employee'}
        </h1>
        <p className='text-sm text-gray-500'>
          {isEdit
            ? 'Edit and save employee details'
            : 'Enter details to onboard a new employee'}
        </p>
      </div>
      <div className='grid grid-cols-2 gap-x-6 gap-y-5'>
        <AppInput
          label='First Name'
          placeholder='Enter first name'
          required
          value={form.firstName}
          error={errors.firstName}
          success={form.firstName ? 'Valid First Name' : undefined}
          onChange={e => setForm({ ...form, firstName: e.target.value })}
        />

        <AppInput
          label='Last Name'
          placeholder='Enter last name'
          value={form.lastName}
          onChange={e => setForm({ ...form, lastName: e.target.value })}
        />

        <AppInput
          label='Employee ID'
          placeholder='Enter employee id'
          required
          disabled={isEdit}
          value={form.employeeId}
          error={errors.employeeId}
          success={form.employeeId ? 'Valid Employee Id' : undefined}
          onChange={e => setForm({ ...form, employeeId: e.target.value })}
        />

        <AppInput
          label='Email ID'
          type='email'
          placeholder='Enter email id'
          required
          disabled={isEdit}
          value={form.email}
          error={errors.email}
          success={form.email ? 'Valid Email Id' : undefined}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />

        <AppSelect
          label='Department'
          value={form.department}
          placeholder='Select department'
          disabled={masterLoading}
          options={{
            default: departments.map(d => ({ label: d, value: d }))
          }}
          error={errors.department}
          success={form.department ? 'Department Selected' : undefined}
          onChange={value => setForm({ ...form, department: value })}
        />

        <AppSelect
          label='Role'
          value={form.custom_system_role || form.designation}
          placeholder='Select role'
          disabled={masterLoading}
          options={{
            system: systemRoles.map(r => ({ label: r, value: r })),
            custom: designations.map(r => ({ label: r, value: r }))
          }}
          error={errors.role}
          success={
            form.custom_system_role || form.designation
              ? 'Role Selected'
              : undefined
          }
          onChange={handleRoleChange}
        />

        <AppSelect
          label='Gender'
          placeholder='Select gender'
          value={form.gender}
          success={form.gender ? 'Gender Selected' : undefined}
          options={{
            default: [
              { label: 'Male', value: 'Male' },
              { label: 'Female', value: 'Female' },
              { label: 'Prefer not to say', value: 'Prefer not to say' }
            ]
          }}
          onChange={value =>
            setForm({
              ...form,
              gender: value as EmployeeFormState['gender']
            })
          }
        />

        <AppInput
          label='Employee CTC'
          placeholder='Enter Cost-To-Company(CTC)'
          value={form.ctc}
          error={errors.ctc}
          success={form.ctc ? 'Valid CTC' : undefined}
          onChange={e => {
            if (/^\d*$/.test(e.target.value)) {
              setForm({ ...form, ctc: e.target.value })
            }
          }}
        />
      </div>

      {mode === 'create' && isLoginRole && (
        <div className='mt-8 border border-border rounded-default px-5 py-8 '>
          <div className='mb-4 space-y-1'>
            <h2 className='font-medium text-gray-900'>Login Credentials</h2>
            <p className='text-sm text-gray-500'>
              Credentials for first-time onboarding only
            </p>
          </div>

          <div className='grid grid-cols-2 gap-x-6 gap-y-5'>
            <AppInput
              label='Password'
              type='password'
              placeholder='Enter password'
              required
              minLength={8}
              maxLength={20}
              value={form.password}
              error={errors.password}
              success={form.password ? 'Valid Password' : undefined}
              onChange={e => setForm({ ...form, password: e.target.value })}
            />
          </div>
        </div>
      )}

      <div className='mt-10 flex justify-end gap-4'>
        <AppButton
          variant='outline-primary'
          fullWidth={false}
          disabled={saving}
          onClick={onCancel}
          className='px-12'
        >
          Cancel
        </AppButton>
        <AppButton
          variant='primary'
          fullWidth={false}
          loading={saving}
          onClick={handleSave}
          className='px-6'
        >
          {isEdit ? 'Save Changes' : 'Create Employee'}
        </AppButton>
      </div>
    </div>
  )
}
