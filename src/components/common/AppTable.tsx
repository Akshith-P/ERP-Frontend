import {
  DataTable,
  DataTableHeader,
  DataTableRow,
  DataTableCell,
  DataTableEmpty
} from '@/components/common/table'
import { TableBody } from '@/components/ui/table'
import type { DataTableColumn } from './table/types'

interface AppDataTableProps<T> {
  columns: DataTableColumn<T>[]
  data: T[]
  emptyColSpan?: number
}

export default function AppDataTable<T>({
  columns,
  data,
  emptyColSpan = columns.length
}: AppDataTableProps<T>) {
  return (
    <DataTable>
      <DataTableHeader columns={columns.map(c => c.header)} />

      {data.length === 0 ? (
        <DataTableEmpty colSpan={emptyColSpan} />
      ) : (
        <TableBody className='space-y-2'>
          {data.map((row, rowIndex) => (
            <DataTableRow key={rowIndex}>
              {columns.map((col, colIndex) => (
                <DataTableCell
                  key={col.key}
                  className={[
                    colIndex === 0 && 'rounded-l-lg border-l',
                    colIndex === columns.length - 1 &&
                      'rounded-r-lg border-r',
                    col.className
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {col.render(row)}
                </DataTableCell>
              ))}
            </DataTableRow>
          ))}
        </TableBody>
      )}
    </DataTable>
  )
}