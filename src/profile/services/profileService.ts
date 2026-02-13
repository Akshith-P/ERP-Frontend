import { api } from '@/api/axios'
import type {
  UpdateProfilePayload,
  UserProfile,
  UserProfileResponse
} from '../types/profile'

export async function getUserProfile (): Promise<UserProfile> {
  const res = await api.get(
    '/api/method/iss_project.api.profile.get_my_profile'
  )

  const data: UserProfileResponse = res.data.message

  return {
    fullName: data.full_name,
    employeeId: data.employee_id,
    email: data.email,
    department: data.department,
    role: data.employee_role,
    avatarUrl: data.avatar_url ?? undefined
  }
}

export async function uploadProfileAvatar (file: File): Promise<string> {
  const formData = new FormData()
  formData.append('file', file)

  const res = await api.post(
    '/api/method/iss_project.www.api.profile.upload_avatar',
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    }
  )

  return res.data.message.avatar_url
}

export async function updateMyProfile (
  payload: UpdateProfilePayload
): Promise<{ avatar_url?: string }> {
  const data: Record<string, string> = {}

  if (payload.firstName?.trim()) data.first_name = payload.firstName.trim()

  if (payload.lastName?.trim()) data.last_name = payload.lastName.trim()

  if (payload.email?.trim()) data.email = payload.email.trim()

  if (payload.employeeId?.trim()) data.employee_id = payload.employeeId.trim()

  if (payload.department?.trim()) data.department = payload.department.trim()

  if (payload.role?.trim()) data.employee_role = payload.role.trim()

  const res = await api.put(
    '/api/method/iss_project.api.profile.update_my_profile',
    { data }
  )

  return res.data.message as { avatar_url?: string }
}

export const removeProfileAvatar = async (): Promise<void> => {
  await api.post('/api/method/iss_project.api.profile.remove_profile_avatar', {
  })
}

export async function getProfileAvatar(): Promise<string | null> {
  const res = await api.get(
    '/api/method/iss_project.api.profile.get_profile_avatar'
  )

  const relativeUrl = res.data.message?.avatar_url

  if (!relativeUrl) return null

  const baseUrl = import.meta.env.VITE_API_BASE_URL

  return `${baseUrl}${relativeUrl}`
}
