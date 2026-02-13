import { api } from '@/api/axios'

export interface CurrentUser {
  email: string
  full_name: string
}

export async function login (
  email: string,
  password: string
): Promise<string[]> {
  try {
    const res = await api.post(
      '/api/method/iss_project.www.api.auth.portal_login',
      { email, password }
    )

    const payload = res.data.message

    if (payload.status !== 'success') {
      throw new Error(payload.message || 'Invalid credentials')
    }

    return payload.message.roles as string[]
  } catch (err: any) {
    const errMessage =
      err?.response?.data?.message?.message ||
      err?.response?.data?.message ||
      err?.message
    throw new Error(errMessage || 'Invalid credentials')
  }
}

export async function getCurrentUserRoles (): Promise<string[]> {
  try {
    const res = await api.get(
      '/api/method/iss_project.www.api.auth.get_current_user_roles'
    )

    return res.data.message
  } catch (error: any) {
    if (error.response?.status === 403) {
      return []
    }
    throw error
  }
}

export async function getCurrentUser (): Promise<CurrentUser | null> {
  const res = await api.get(
    '/api/method/iss_project.www.api.auth.get_current_user'
  )
  return res.data.message ?? null
}

export async function logout (): Promise<void> {
  try {
    await api.post('/api/method/logout')
  } catch (error) {
    console.warn(
      '[Auth] Logout API failed, clearing local session anyway',
      error
    )
  }
}

export async function resetMyPassword (newPassword: string): Promise<void> {
  await api.post('/api/method/iss_project.api.profile.reset_my_password', {
    new_password: newPassword
  })
}

export async function forgotPassword (email: string): Promise<void> {
  await api.post('/api/method/iss_project.api.auth.forgot_password', { email })
}

export async function resetPasswordWithToken (
  newPassword: string
): Promise<void> {
  await api.post('/api/method/iss_project.api.auth.reset_password_with_token', {
    new_password: newPassword
  })
}


export async function getRedirectForUser (): Promise<string> {
  const res = await api.get(
    '/api/method/iss_project.www.api.auth.get_redirect_for_user'
  )
  return res.data.message.home_page
}
