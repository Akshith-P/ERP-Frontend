import { Card, CardContent } from '@/components/ui/card'

export default function ProjectDates() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="rounded-xl shadow-sm">
        <CardContent>
          <p className="text-sm text-muted-foreground">Project Start Date</p>
          <p className="font-medium">August 5, 2025</p>
        </CardContent>
      </Card>

      <Card className="rounded-xl shadow-sm">
        <CardContent>
          <p className="text-sm text-muted-foreground">Project End Date</p>
          <p className="font-medium">October 5, 2025</p>
        </CardContent>
      </Card>
    </div>
  )
}