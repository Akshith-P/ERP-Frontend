import { TableHeader, TableRow, TableHead } from "@/components/ui/table"

interface Props {
  columns: string[]
}

export default function DataTableHeader({ columns }: Props) {
  return (
    <TableHeader>
      <TableRow >
        {columns.map(col => (
          <TableHead
            key={col}
            className="text-sm font-medium text-gray-600"
          >
            {col}
          </TableHead>
        ))}
      </TableRow>
    </TableHeader>
  )
}