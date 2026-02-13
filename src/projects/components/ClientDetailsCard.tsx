import { Card, CardContent } from '@/components/ui/card'

export default function ClientDetailsCard() {
  return (
    <Card className="rounded-xl shadow-sm">
      <CardContent className="space-y-4">
        <h3 className="font-medium">Client Details</h3>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Client Name</span>
            <span>SourceBytes</span>
          </div>
          <div className="flex justify-between">
            <span>Phone</span>
            <span>+91 6454646454</span>
          </div>
          <div className="flex justify-between">
            <span>GST</span>
            <span>27ABCDE1234F1Z5</span>
          </div>
          <div className="flex justify-between">
            <span>Email</span>
            <span>info@sourcebytes.com</span>
          </div>
          <div className="flex justify-between">
            <span>Location</span>
            <span>India</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}