import { TableBody, TableRow, TableCell } from "@/components/ui/table"

interface Props {
  colSpan: number
  message?: string
}

export default function DataTableEmpty({
  colSpan,
  message = "No records found",
}: Props) {
  return (
    <TableBody>
      <TableRow>
        <TableCell
          colSpan={colSpan}
          className="py-10 text-center text-sm text-gray-500"
        >
          {message}
        </TableCell>
      </TableRow>
    </TableBody>
  )
}