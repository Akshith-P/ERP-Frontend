import { Card, CardContent } from '@/components/ui/card'

export default function BudgetDetailsCard() {
  return (
    <Card className="rounded-xl shadow-sm">
      <CardContent className="space-y-4">
        <h3 className="font-medium">Budget Details</h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Client Name</p>
            <p className="font-medium">Bisoyi P LTD</p>
          </div>
          <div>
            <p className="text-muted-foreground">Project Manager</p>
            <p className="font-medium">Bhavana</p>
          </div>
          <div>
            <p className="text-muted-foreground">Account Manager</p>
            <p className="font-medium">Bhavana</p>
          </div>
          <div>
            <p className="text-muted-foreground">Deal Size</p>
            <p className="font-medium">₹25,00,000</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}