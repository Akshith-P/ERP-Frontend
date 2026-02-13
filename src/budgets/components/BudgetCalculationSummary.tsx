import { Card, CardContent } from '@/components/ui/card'

export default function BudgetCalculationSummary() {
  return (
    <Card className="rounded-xl shadow-sm">
      <CardContent className="space-y-4">
        <h3 className="font-medium">Total calculation Summary</h3>

        <div className="flex justify-between text-sm">
          <span>Total Employee Cost</span>
          <span>₹0</span>
        </div>

        <div className="flex justify-between text-sm">
          <span>Total Miscellaneous cost</span>
          <span>₹0</span>
        </div>

        <div className="flex justify-between border-t pt-4 font-semibold text-lg">
          <span>Total Expense</span>
          <span>₹0 </span>
        </div>
      </CardContent>
    </Card>
  )
}