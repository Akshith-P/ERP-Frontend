import { useEffect, useRef, useState } from 'react'
import UserAvatar from '@/components/common/UserAvatar'
import { AppButton } from '@/components/common/AppButton'
import {
  uploadProfileAvatar,
  removeProfileAvatar,
  getProfileAvatar
} from '../services/profileService'
import { AppToast } from '@/components/common/AppToast'
import { UploadCloud, Trash2 } from 'lucide-react'

interface Props {
  fullName: string
  onAvatarUpdated: (url: string | null) => void
}

export default function ProfileAvatarUploader ({
  fullName,
  onAvatarUpdated
}: Props) {
  const fileRef = useRef<HTMLInputElement>(null)

  const [preview, setPreview] = useState<string | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchAvatar = async () => {
      try {
        const url = await getProfileAvatar()

        if (url) {
          setPreview(url)
          onAvatarUpdated(url)
        } else {
          setPreview(null)
          onAvatarUpdated(null)
        }
      } catch (error) {
        console.error(error)
        AppToast.error('Failed to load profile picture')
        setPreview(null)
        onAvatarUpdated(null)
      }
    }

    fetchAvatar()
  }, [])

  useEffect(() => {
    return () => {
      if (preview?.startsWith('blob:')) {
        URL.revokeObjectURL(preview)
      }
    }
  }, [preview])

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0]
    if (!selected) return

    if (!selected.type.startsWith('image/')) {
      AppToast.error('Please select a valid image file')
      return
    }

    const blobUrl = URL.createObjectURL(selected)
    setFile(selected)
    setPreview(blobUrl)
  }

  const handleUpload = async () => {
    if (!file) return

    try {
      setLoading(true)

      const newUrl = await uploadProfileAvatar(file)

      setPreview(newUrl)
      setFile(null)

      if (fileRef.current) {
        fileRef.current.value = ''
      }

      onAvatarUpdated(newUrl)

      AppToast.success('Profile picture updated')
    } catch {
      AppToast.error('Failed to upload profile picture')
    } finally {
      setLoading(false)
    }
  }

  const handleCancelSelection = () => {
    if (preview?.startsWith('blob:')) {
      URL.revokeObjectURL(preview)
    }

    setPreview(null)
    setFile(null)

    if (fileRef.current) {
      fileRef.current.value = ''
    }
  }

  const handleRemoveAvatar = async () => {
    try {
      setLoading(true)

      await removeProfileAvatar()

      setPreview(null)
      setFile(null)

      if (fileRef.current) {
        fileRef.current.value = ''
      }

      onAvatarUpdated(null)

      AppToast.success('Profile picture removed')
    } catch {
      AppToast.error('Failed to remove profile picture')
    } finally {
      setLoading(false)
    }
  }

  const hasExistingAvatar = !!preview && !preview.startsWith('blob:')

  return (
    <div className='flex items-center gap-6'>
      <div
        onClick={() => !loading && fileRef.current?.click()}
        className={`cursor-pointer ${loading ? 'opacity-60' : ''}`}
      >
        <UserAvatar fullName={fullName} imageUrl={preview} size={150} />
      </div>

      <div className='space-y-3 flex flex-col items-center justify-center'>
        <input
          ref={fileRef}
          type='file'
          accept='image/*'
          hidden
          onChange={handleSelect}
        />

        <div className='flex flex-row gap-4'>
          <AppButton
            variant='outline-primary'
            fullWidth={false}
            disabled={loading}
            onClick={() => fileRef.current?.click()}
            className='flex items-center gap-2 px-6 py-3 text-base'
          >
            <UploadCloud className='h-5 w-5' />
            Upload Profile Picture
          </AppButton>
          {!file && hasExistingAvatar && (
            <AppButton
              variant='outline-dark'
              fullWidth={false}
              onClick={handleRemoveAvatar}
              disabled={loading}
              className='flex items-center gap-2'
            >
              <Trash2 className='h-4 w-4' />
              Remove Profile Pic
            </AppButton>
          )}
        </div>

        <p className='text-sm text-gray-500 font-medium'>
          At least 300x300px recommended.
          <br />
          JPG or PNG is allowed
        </p>

        {file && (
          <div className='flex items-center gap-3'>
            <AppButton
              fullWidth={false}
              variant='outline-dark'
              onClick={handleCancelSelection}
              disabled={loading}
            >
              Cancel
            </AppButton>

            <AppButton
              loading={loading}
              fullWidth={false}
              variant='primary'
              onClick={handleUpload}
            >
              Save Photo
            </AppButton>
          </div>
        )}
      </div>
    </div>
  )
}
