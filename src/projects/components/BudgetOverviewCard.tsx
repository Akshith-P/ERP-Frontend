import { Card, CardContent } from '@/components/ui/card'

export default function BudgetOverviewCard() {
  return (
    <Card className="rounded-xl shadow-sm">
      <CardContent className="space-y-4">
        <h3 className="font-medium">Budget Overview</h3>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Deal Size</span>
            <span>₹25,00,000</span>
          </div>
          <div className="flex justify-between">
            <span>Total Budget</span>
            <span>₹20,00,000</span>
          </div>
          <div className="flex justify-between">
            <span>Total Miscellaneous</span>
            <span>₹16,780</span>
          </div>
          <div className="flex justify-between">
            <span>Spent</span>
            <span>₹28,500</span>
          </div>
          <div className="flex justify-between font-medium">
            <span>Remaining</span>
            <span>₹19,71,500</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}