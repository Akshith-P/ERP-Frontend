export const ROLES = {
  HR: ["HR Manager", "HR & Finance", "HR User"],
  PM: ["Project Manager"],
  DEV: ["Developer"],
  MANAGEMENT: ["System Manager", "Management"],
} as const

export type RoleGroup = keyof typeof ROLES

export const ROLE_LABEL_MAP: Record<string, string> = {
  HR: 'HR & Finance',
  PM: 'Project Manager',
  DEV: 'Developer',
  MANAGEMENT: 'Management'
}