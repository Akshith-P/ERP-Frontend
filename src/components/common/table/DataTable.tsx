import { Table } from "@/components/ui/table"

interface Props {
  children: React.ReactNode
}

export default function DataTable({ children }: Props) {
  return (
    <div className="w-full overflow-x-auto border-0">
      <Table>{children}</Table>
    </div>
  )
}