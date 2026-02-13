import { useEffect, useState } from 'react'
import { getUserProfile } from '../services/profileService'
import type { UserProfile } from '../types/profile'
import ProfileHeader from '../components/ProfileHeader'
import ProfileInfoCard from '../components/ProfileInfo'
import ResetPasswordCard from '../components/ResetPassword'
import { AppToast } from '@/components/common/AppToast'
import ProfileAvatarUploader from '../components/ProfileAvatarUploader'
import { useAuth } from '@/auth/hooks/useAuth'

export default function ProfilePage () {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const { updateUser } = useAuth()

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getUserProfile()
        setProfile(data)
      } catch {
        AppToast.error('Failed to load profile details')
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [])

  if (loading) return null
  if (!profile) return null

  return (
    <div className='flex flex-col gap-6 border p-6 bg-white border-border rounded-default justify-center'>
      <ProfileHeader profile={profile} />

      <ProfileAvatarUploader
        fullName={profile.fullName}
        onAvatarUpdated={newUrl => {
          setProfile(prev =>
            prev
              ? {
                  ...prev,
                  avatarUrl: newUrl
                }
              : prev
          )
          updateUser({ avatarUrl: newUrl })
        }}
      />

      <ProfileInfoCard profile={profile} />
      <ResetPasswordCard />
    </div>
  )
}
