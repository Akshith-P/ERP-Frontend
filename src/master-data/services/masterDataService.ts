import { api } from '@/api/axios'

export const getDepartments = async (): Promise<string[]> => {
  const res = await api.get(
    '/api/method/iss_project.api.employee.get_departments'
  )
  return res.data.message
}

export const getDesignations = async (): Promise<string[]> => {
  const res = await api.get(
    '/api/method/iss_project.api.employee.get_designations'
  )
  return res.data.message
}

export const getSystemRoles = async (): Promise<string[]> => {
  const res = await api.get(
    '/api/method/iss_project.api.employee.get_system_roles'
  )
  return res.data.message
}