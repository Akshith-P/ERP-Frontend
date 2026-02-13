import { TableRow } from "@/components/ui/table"

interface Props {
  children: React.ReactNode
}

export default function DataTableRow({ children }: Props) {
  return (
    <TableRow className="hover:bg-gray-50 transition">
      {children}
    </TableRow>
  )
}