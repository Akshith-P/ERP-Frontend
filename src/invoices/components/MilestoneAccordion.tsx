import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent
} from '@/components/ui/accordion'
import { Check } from 'lucide-react'

export default function MilestoneAccordion() {
  return (
    <div className="space-y-4">
      <h3 className="font-medium">Milestones & Budget Allocation</h3>

      <Accordion type="single" collapsible className="space-y-4">

        <AccordionItem value="item-1" className="border rounded-xl px-4">
          <AccordionTrigger className="flex items-center justify-between">

            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-md border flex items-center justify-center">
                <Check className="h-4 w-4 text-green-600" />
              </div>

              <div className="text-left">
                <p className="font-medium">
                  Milestone 1: Budget Allocation
                </p>
                <p className="text-xs text-muted-foreground">
                  Completed on November 20, 2025
                </p>
              </div>
            </div>

            <span className="px-3 py-1 rounded-full bg-green-100 text-green-600 text-xs">
              Paid
            </span>

          </AccordionTrigger>

          <AccordionContent className="pt-4 border-t border-b  text-sm space-y-4">

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div>
                <p className="text-muted-foreground">Budget Allocated</p>
                <p className="font-medium">₹2,450,000</p>
              </div>

              <div>
                <p className="text-muted-foreground">Invoiced</p>
                <p className="font-medium">₹1,823,400</p>
              </div>

              <div>
                <p className="text-muted-foreground">Invoice Date</p>
                <p className="font-medium">1 January, 2026</p>
              </div>

              <div>
                <p className="text-muted-foreground">Payment Status</p>
                <span className="px-3 py-1 rounded-full bg-green-100 text-green-600 text-xs">
                  Paid
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <button className="text-xs bg-indigo-600 text-white rounded-md px-3 py-1">
                  Proforma Invoice
                </button>
                <button className="text-xs border border-indigo-600 text-indigo-600 rounded-md px-3 py-1">
                  Tax Invoice
                </button>
              </div>
            </div>

          </AccordionContent>
        </AccordionItem>

      </Accordion>
    </div>
  )
}