import { Card } from '@/components/ui/card'
import InvoiceHeader from '../components/InvoiceHeader'
import ProjectInvoiceDetails from '../components/ProjectInvoiceDetails'
import InvoiceProgressSection from '../components/InvoiceProgressSection'
import MilestoneAccordion from '../components/MilestoneAccordion'

export default function InvoicesViewPage() {
  return (
    <div className="space-y-6">
      <Card className="rounded-2xl border border-border p-6 space-y-6">

        <InvoiceHeader />

        <ProjectInvoiceDetails />

        <InvoiceProgressSection />

        <MilestoneAccordion />

      </Card>
    </div>
  )
}