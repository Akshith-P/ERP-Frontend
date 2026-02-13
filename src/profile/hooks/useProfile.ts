import { useEffect, useState } from "react"
import { getUserProfile } from "../services/profileService"
import type { UserProfile } from "../types/profile"

export function useProfile() {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getUserProfile()
      .then(setProfile)
      .finally(() => setLoading(false))
  }, [])

  return { profile, setProfile, loading }
}