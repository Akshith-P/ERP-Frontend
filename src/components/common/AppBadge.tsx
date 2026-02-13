import { Badge } from "@/components/ui/badge"
import clsx from "clsx"

type BadgeVariant =
  | "department-it"
  | "department-hr"
  | "department-finance"
  | "role-hr"
  | "role-developer"
  | "role-project-manager"
  | "role-management"
  | "default"

interface Props {
  label: string
  variant?: BadgeVariant
  className?: string
}

export default function AppBadge({
  label,
  variant = "default",
  className,
}: Props) {
  const variants: Record<BadgeVariant, string> = {
    
    "department-it":
      "bg-emerald-100 text-emerald-700",
    "department-hr":
      "bg-indigo-100 text-indigo-700",
    "department-finance":
      "bg-amber-100 text-amber-700",

    "role-hr":
      "bg-purple-100 text-purple-700",

    "role-developer":
      "bg-orange-100 text-orange-700",

    "role-project-manager":
      "bg-blue-100 text-blue-700",

    "role-management":
      "bg-rose-100 text-rose-700",

    default:
      "bg-gray-100 text-gray-700",
  }

  return (
    <Badge
      className={clsx(
        "rounded-full px-6 py-1 text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {label}
    </Badge>
  )
}