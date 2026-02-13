import { Card, CardContent } from '@/components/ui/card'
import { Calendar, Clock, Users } from 'lucide-react'

export default function BudgetMetaInfo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      <Card className="rounded-xl shadow-sm">
        <CardContent className="flex items-center gap-4">
          <Calendar className="h-5 w-5 text-indigo-600" />
          <div>
            <p className="text-xs text-muted-foreground">Project Start Date</p>
            <p className="font-medium">January 25, 2026</p>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-xl shadow-sm">
        <CardContent className="flex items-center gap-4">
          <Calendar className="h-5 w-5 text-indigo-600" />
          <div>
            <p className="text-xs text-muted-foreground">Project End Date</p>
            <p className="font-medium">March 25, 2026</p>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-xl shadow-sm">
        <CardContent className="flex items-center gap-4">
          <Clock className="h-5 w-5 text-indigo-600" />
          <div>
            <p className="text-xs text-muted-foreground">Project Duration</p>
            <p className="font-medium">3 Months</p>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-xl shadow-sm">
        <CardContent className="flex items-center gap-4">
          <Users className="h-5 w-5 text-indigo-600" />
          <div>
            <p className="text-xs text-muted-foreground">No of Employees</p>
            <p className="font-medium">12</p>
          </div>
        </CardContent>
      </Card>

    </div>
  )
}