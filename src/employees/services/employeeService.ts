import axios from 'axios'
import type {
  CreateEmployeePayload,
  UpdateEmployeePayload,
  EmployeeListItem,
  EmployeeDetails
} from '@/employees/types/employee'


export const createEmployee = async (
  payload: CreateEmployeePayload
) => {
  const res = await axios.post(
    '/api/method/iss_project.api.employee.create_employee',
    { data: payload }
  )

  return res.data.message
}

export const updateEmployee = async (
  employeeId: string,
  payload: UpdateEmployeePayload
) => {
  const res = await axios.post(
    '/api/method/iss_project.api.employee.update_employee',
    {
      employee_number: employeeId,
      data: payload
    }
  )

  return res.data.message
}

export const getEmployees = async (): Promise<EmployeeListItem[]> => {
  const res = await axios.get(
    '/api/method/iss_project.api.employee.get_employees'
  )

  return res.data.message.data
}

export const getEmployeeById = async (
  employeeId: string
): Promise<EmployeeDetails> => {
  const res = await axios.get(
    '/api/method/iss_project.api.employee.get_employee_by_id',
    {
      params: { employee_id: employeeId }
    }
  )

  return res.data.message.data
}

export const disableEmployeeById = async (
  employeeId: string
): Promise<{ status: string; message: string }> => {
  const res = await axios.post(
    '/api/method/iss_project.api.employee.disable_employee',
    {
      employee_id: employeeId
    }
  )

  return res.data.message
}