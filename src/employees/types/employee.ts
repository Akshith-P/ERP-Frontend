export interface EmployeeFormState {
  firstName: string
  lastName: string
  employeeId: string
  email: string
  department: string
  designation: string
  custom_system_role: string
  gender: 'Male' | 'Female' | 'Prefer not to say'
  ctc: string
  password?: string
}

export interface CreateEmployeePayload {
  first_name: string
  last_name?: string
  employee_id: string
  email: string
  department: string
  designation: string
  custom_system_role: string
  gender: string
  ctc?: number
  password: string
}

export interface UpdateEmployeePayload {
  first_name?: string
  last_name?: string
  department?: string
  designation?: string
  custom_system_role?: string
  gender?: string
  ctc?: number
}

export interface EmployeeListItem {
  employee_id: string
  name: string
  department: string
  designation: string
  system_role: string | null
  email: string | null
}


export interface EmployeeDetails {
  employee_id: string
  name: string
  department: string
  designation: string
  system_role: string | null
  email: string | null
  gender: string
  ctc: number | null
}

export const mapFormToCreatePayload = (
  form: EmployeeFormState
): CreateEmployeePayload => {
  if (!form.password) {
    throw new Error('Password is required to create employee')
  }

  return {
    first_name: form.firstName,
    last_name: form.lastName || undefined,
    employee_id: form.employeeId,
    email: form.email,
    department: form.department,
    designation: form.designation,
    custom_system_role: form.custom_system_role,
    gender: form.gender,
    ctc: form.ctc ? Number(form.ctc) : undefined,
    password: form.password
  }
}

export const mapFormToUpdatePayload = (
  form: EmployeeFormState
): UpdateEmployeePayload => ({
  first_name: form.firstName,
  last_name: form.lastName || undefined,
  department: form.department,
  designation: form.designation,
  custom_system_role: form.custom_system_role,
  gender: form.gender,
  ctc: form.ctc ? Number(form.ctc) : undefined
})