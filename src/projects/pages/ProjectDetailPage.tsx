import { Card } from '@/components/ui/card'
import ProjectHeader from '../components/ProjectHeader'
import ProjectMetaCards from '../components/ProjectMetaCards'
import BudgetOverviewCard from '../components/BudgetOverviewCard'
import ProjectDates from '../components/ProjectDates'
import MilestoneStatus from '../components/MilestoneStatus'
import AssignTeamMember from '../components/AssignTeamMember'
import PaymentMilestoneTable from '../components/PaymentMilestoneTable'
import ClientDetailsCard from '../components/ClientDetailsCard'

export default function ProjectDetailPage() {

  return (
    <div className="space-y-6">
      <Card className="rounded-2xl border border-border p-6 space-y-6">

        <ProjectHeader />

        <ProjectMetaCards />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <BudgetOverviewCard />
          <ClientDetailsCard />
        </div>

        <ProjectDates />

        <MilestoneStatus />

        <AssignTeamMember />

        <PaymentMilestoneTable />

        

      </Card>
    </div>
  )
}
