import { Card } from '@/components/ui/card'
import BudgetHeader from '../components/BudgetHeader'
import BudgetDetailsCard from '../components/BudgetDetailsCard'
import BudgetMetaInfo from '../components/BudgetMetaInfo'
import BudgetSummaryCards from '../components/BudgetSummaryCards'
import EmployeeCostTable from '../components/EmployeeCostTable'
import BudgetCalculationSummary from '../components/BudgetCalculationSummary'

export default function BudgetDetailPage() {
  return (
    <div className="space-y-6">
      <Card className="rounded-2xl border border-border p-6 space-y-6">

        <BudgetHeader />

        <BudgetDetailsCard />

        <BudgetMetaInfo />

        <BudgetSummaryCards />

        <EmployeeCostTable />

        <BudgetCalculationSummary />

      </Card>
    </div>
  )
}