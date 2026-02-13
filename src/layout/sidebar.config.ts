import type { LucideIcon } from "lucide-react"
import {
  Home,
  FolderKanban,
  Users,
  Wallet,
  FileText,
  TrendingUp,
  CheckSquare,
  Clock,
  BarChart3,
  Activity,
} from "lucide-react"

export interface SidebarItem {
  label: string
  path: string
  icon: LucideIcon
}

export const SIDEBAR_CONFIG: Record<string, SidebarItem[]> = {
  HR: [
    { label: "Dashboard", path: "/hr", icon: Home },
    { label: "Projects", path: "/hr/projects", icon: FolderKanban },
    { label: "Employees", path: "/hr/employees", icon: Users },
    { label: "Budgets", path: "/hr/budgets", icon: Wallet },
    { label: "Invoices", path: "/hr/invoices", icon: FileText },
    { label: "Forecasts", path: "/hr/forecasts", icon: TrendingUp },
  ],

  PM: [
    { label: "Dashboard", path: "/pm", icon: Home },
    { label: "Tasks", path: "/pm/tasks", icon: CheckSquare },
    { label: "Projects", path: "/pm/projects", icon: FolderKanban },
    { label: "Timesheets", path: "/pm/timesheets", icon: Clock },
    { label: "Forecasts", path: "/pm/forecasts", icon: TrendingUp },
    { label: "Resources", path: "/pm/resources", icon: Activity },
    { label: "Budgets", path: "/pm/budgets", icon: Wallet },
    { label: "Scorecards", path: "/pm/scorecards", icon: BarChart3 },
  ],

  DEV: [
    { label: "Dashboard", path: "/dev", icon: Home },
    { label: "My Tasks", path: "/dev/tasks", icon: CheckSquare },
    { label: "My Projects", path: "/dev/projects", icon: FolderKanban },
    { label: "Timesheets", path: "/dev/timesheets", icon: Clock },
  ],

  MANAGEMENT: [
    { label: "Dashboard", path: "/management", icon: Home },
    { label: "Projects", path: "/management/projects", icon: FolderKanban },
    { label: "Budgets", path: "/management/budgets", icon: Wallet },
    { label: "Resource Heatmap", path: "/management/heatmaps", icon: TrendingUp },
  ],
}
