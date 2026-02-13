import { AppButton } from '@/components/common/AppButton'

export default function ProjectHeader() {
  return (
    <div className="flex justify-between items-start">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">
          SourceBytes
        </h1>
        <p className="text-sm text-muted-foreground">
          Project ID : ISS/0001
        </p>

        <div className="flex gap-3 mt-3 text-sm">
          <span className="px-3 py-1 rounded-full bg-green-100 text-green-700">
            Progress
          </span>
          <span className="px-3 py-1 rounded-full bg-red-100 text-red-600">
            High
          </span>
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700">
            Healthy
          </span>
        </div>

        <p className="mt-4 text-sm text-muted-foreground max-w-3xl">
          SourceBytes is an AI-powered platform that enables businesses to build intelligent bots and automate conversations.
        </p>
      </div>

      <AppButton variant="primary" fullWidth={false}>
        Edit
      </AppButton>
    </div>
  )
}