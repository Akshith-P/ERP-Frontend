import { TableCell } from '@/components/ui/table'
import clsx from 'clsx'

interface Props {
  children: React.ReactNode
  className?: string
}

export default function DataTableCell ({ children, className }: Props) {
  return (
    <TableCell
      className={clsx(`px-4 py-2.5 text-sm text-gray-800 align-middle border-y border-border`,
        className
      )}
    >
      {children}
    </TableCell>
  )
}
