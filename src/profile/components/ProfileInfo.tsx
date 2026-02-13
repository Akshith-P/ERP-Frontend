import type { UserProfile } from "../types/profile"

interface Props {
  profile: UserProfile
}

export default function ProfileInfoCard({ profile }: Props) {
  return (
    <div className="bg-white border border-border rounded-default px-6 py-5">
      <h2 className="text-sm font-semibold text-gray-900 mb-4">
        Personal Info
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-y-4 gap-x-8">
        <Info label="Full Name" value={profile.fullName} />
        <Info label="Employee ID" value={profile.employeeId} />
        <Info label="Email ID" value={profile.email} />
        <Info label="Department" value={profile.department} />
        <Info label="Role" value={profile.role} />
      </div>
    </div>
  )
}

function Info({ label, value }: { label: string; value: string }) {
  return (
      <div className="space-y-1">
        <p className="text-gray-500 text-xs">{label}</p>
        <p className="text-sm font-medium text-gray-900">{value}</p>
      </div>

  )
}
