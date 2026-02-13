import { ROLES, type RoleGroup } from "@/auth/constants/roles"

export function resolvePrimaryRole(
  roles: string[]
): RoleGroup | null {
  for (const group of Object.keys(ROLES) as RoleGroup[]) {
    const roleList = ROLES[group] as readonly string[]
    if (roles.some(r => roleList.includes(r))) {
      return group
    }
  }
  return null
}