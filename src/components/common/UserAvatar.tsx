import { useState } from "react"

interface UserAvatarProps {
  fullName?: string | null
  imageUrl?: string | null
  size?: number
}

export default function UserAvatar({
  fullName,
  imageUrl,
  size = 36
}: UserAvatarProps) {
  const [imgError, setImgError] = useState(false)

  const getInitials = (name?: string | null) => {
    if (!name) return '?'

    const parts = name.trim().split(' ').filter(Boolean)

    if (parts.length === 1) {
      return parts[0][0]?.toUpperCase()
    }

    return (
      parts[0][0]?.toUpperCase() +
      parts[parts.length - 1][0]?.toUpperCase()
    )
  }

  const fontSize = Math.round(size * 0.45)

  // Convert relative /files URL to absolute
  const resolvedImageUrl =
    imageUrl && imageUrl.startsWith('/files')
      ? `${import.meta.env.VITE_API_BASE_URL}${imageUrl}`
      : imageUrl

  if (resolvedImageUrl && !imgError) {
    return (
      <img
        src={resolvedImageUrl}
        alt={fullName ?? 'User'}
        style={{ width: size, height: size }}
        className='rounded-full object-cover'
        onError={() => setImgError(true)}
      />
    )
  }

  return (
    <div
      style={{ width: size, height: size, fontSize }}
      className='rounded-full bg-primary text-white flex items-center justify-center font-semibold'
    >
      {getInitials(fullName)}
    </div>
  )
}