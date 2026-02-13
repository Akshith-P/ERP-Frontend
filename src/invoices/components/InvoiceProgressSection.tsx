import { Card, CardContent } from '@/components/ui/card'

export default function InvoiceProgressSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      <Card className="rounded-xl shadow-sm">
        <CardContent className="flex items-center gap-6">

          <div className="relative w-24 h-24">
            <div className="w-24 h-24 rounded-full border-8 border-indigo-600 flex items-center justify-center">
              <span className="text-lg font-semibold">80%</span>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-2">
              Project Completion
            </p>
          </div>

          <div className="text-sm space-y-2">
            <p className='font-semibold text-base'>Overall Progress</p>
            <div className="flex justify-between gap-6">
              <span>Completed Milestones</span>
              <span>2 of 5</span>
            </div>

            <div className="flex justify-between gap-6">
              <span>In Progress</span>
              <span>1</span>
            </div>

            <div className="flex justify-between gap-6">
              <span>Remaining</span>
              <span>2</span>
            </div>
          </div>

        </CardContent>
      </Card>

      <Card className="rounded-xl shadow-sm">
        <CardContent className="space-y-4">
          <h3 className="font-medium">Budget Summary</h3>

          <div>
            <div className="flex justify-between text-xs">
              <span>Total Budget</span>
              <span>₹2,450,000</span>
            </div>
            <div className="w-full bg-gray-200 h-2 rounded-full mt-1">
              <div className="bg-indigo-600 h-2 rounded-full w-full" />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs">
              <span>Invoiced</span>
              <span>₹1,823,400</span>
            </div>
            <div className="w-full bg-gray-200 h-2 rounded-full mt-1">
              <div className="bg-indigo-600 h-2 rounded-full w-[75%]" />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs">
              <span>Remaining</span>
              <span>₹626,600</span>
            </div>
            <div className="w-full bg-gray-200 h-2 rounded-full mt-1">
              <div className="bg-indigo-600 h-2 rounded-full w-[25%]" />
            </div>
          </div>

        </CardContent>
      </Card>

    </div>
  )
}