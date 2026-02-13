import { Card, CardContent } from '@/components/ui/card'
import { User, Briefcase, CheckCircle2, ClipboardList } from 'lucide-react'

export default function ProjectMetaCards() {
  const items = [
    {
      label: 'Project Manager',
      value: 'Bhavana B',
      icon: <User className="h-4 w-4 text-white" />
    },
    {
      label: 'Account Manager',
      value: 'Bhavana B',
      icon: <Briefcase className="h-4 w-4 text-white" />
    },
    {
      label: 'Project Domain',
      value: 'Service',
      icon: <CheckCircle2 className="h-4 w-4 text-white" />
    },
    {
      label: 'Project Type',
      value: 'Billable',
      icon: <ClipboardList className="h-4 w-4 text-white" />
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map(item => (
        <Card key={item.label} className="rounded-xl shadow-sm border border-border">
          <CardContent className="space-y-4">

            {/* Top Section */}
            <div className="flex justify-between items-center">
              <p className="text-sm font-medium text-gray-700">
                {item.label}
              </p>

              <div className="h-9 w-9 rounded-lg bg-indigo-600 flex items-center justify-center">
                {item.icon}
              </div>
            </div>

            {/* Value */}
            <p className="text-sm text-muted-foreground">
              {item.value}
            </p>

          </CardContent>
        </Card>
      ))}
    </div>
  )
}
