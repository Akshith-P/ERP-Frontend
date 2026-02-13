import { Card, CardContent } from '@/components/ui/card'

export default function ProjectInvoiceDetails() {
  return (
    <Card className="rounded-xl shadow-sm">
      <CardContent className="space-y-4">
        <h3 className="font-medium">Project Invoice Details</h3>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Project Value</p>
            <p className="font-medium">₹2,450,000</p>
          </div>

          <div>
            <p className="text-muted-foreground">Invoiced</p>
            <p className="font-medium">₹1,823,400</p>
          </div>

          <div>
            <p className="text-muted-foreground">Remaining</p>
            <p className="font-medium">₹626,600</p>
          </div>

          <div>
            <p className="text-muted-foreground">Project Start Date</p>
            <p className="font-medium">1 January, 2026</p>
          </div>

          <div>
            <p className="text-muted-foreground">Project End Date</p>
            <p className="font-medium">1 March, 2026</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}