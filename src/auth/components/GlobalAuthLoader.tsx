import { useAuth } from "@/auth/hooks/useAuth"

export default function GlobalAuthLoader() {
  const { loading } = useAuth()

  if (!loading) return null

  return (
    <div className="fixed inset-0 z-9999 flex items-center justify-center bg-white/70 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
        <p className="text-sm text-gray-600">
          Restoring session…
        </p>
      </div>
    </div>
  )
}