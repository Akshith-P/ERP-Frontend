import { Card, CardContent } from '@/components/ui/card'

export default function BudgetSummaryCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

      <Card className="rounded-xl bg-indigo-50">
        <CardContent className="space-y-2">
          <p className="text-sm font-medium">Total Budget</p>
          <p className="text-xl font-semibold">₹2,450,000</p>
          <p className="text-xs text-muted-foreground">FY 2025</p>
        </CardContent>
      </Card>

      <Card className="rounded-xl bg-indigo-50">
        <CardContent className="space-y-3">
          <p className="text-sm font-medium">Utilized Budget</p>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-indigo-600 h-2 rounded-full w-[75%]" />
          </div>
          <p className="text-sm font-semibold">₹1,823,400</p>
          <p className="text-xs text-muted-foreground">74% Utilized</p>
        </CardContent>
      </Card>

      <Card className="rounded-xl bg-indigo-50">
        <CardContent className="space-y-2">
          <p className="text-sm font-medium">Remaining Balance</p>
          <p className="text-xl font-semibold">₹626,600</p>
          <p className="text-xs text-muted-foreground">26% Available</p>
        </CardContent>
      </Card>

    </div>
  )
}