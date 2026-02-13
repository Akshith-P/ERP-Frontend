export default function BudgetHeader() {
  return (
    <div>
      <h1 className="text-xl font-semibold text-gray-900">
        SourceBytes
      </h1>
      <p className="text-sm text-muted-foreground">
        Project ID : ISS/0001
      </p>

      <div className="flex gap-3 mt-3 text-sm">
        <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-600">
          Progress
        </span>
        <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-600">
          On Track
        </span>
      </div>
    </div>
  )
}
