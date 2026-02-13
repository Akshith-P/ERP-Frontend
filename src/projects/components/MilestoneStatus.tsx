import { Card, CardContent } from '@/components/ui/card'

export default function MilestoneStatus() {
  return (
    <Card className="rounded-xl shadow-sm">
      <CardContent className="space-y-4">
        <div className="flex justify-between">
          <h3 className="font-medium">Milestone Status</h3>
          <span className="text-sm font-medium">68%</span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-indigo-600 h-2 rounded-full w-[68%]" />
        </div>

        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Milestones 3/5</span>
          <span>Date Elapsed 42/60</span>
        </div>
      </CardContent>
    </Card>
  )
}