export interface UserProfile {
  fullName: string
  employeeId: string
  email: string
  department: string
  role: string
  avatarUrl?: string | null
}


export interface UserProfileResponse {
  profile_id: string
  user: string
  employee_id: string
  first_name: string
  last_name: string
  full_name: string
  email: string
  department: string
  employee_role: string
  avatar_url: string | null
  has_avatar: boolean
}

export interface UpdateProfilePayload {
  firstName?: string
  lastName?: string
  email?: string
  employeeId?: string
  department?: string
  role?: string
}