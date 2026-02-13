import { Button } from '@/components/ui/button'
import { Spinner } from './Spinner'
import clsx from 'clsx'

type ButtonVariant = 'primary' | 'outline-primary' | 'outline-dark'

interface Props {
  children: React.ReactNode
  loading?: boolean
  disabled?: boolean
  onClick?: () => void
  type?: 'button' | 'submit'
  variant?: ButtonVariant
  fullWidth?: boolean
  className?: string
}

export function AppButton ({
  children,
  loading = false,
  disabled = false,
  onClick,
  type = 'button',
  variant = 'primary',
  fullWidth = true,
  className
}: Props) {
  const isDisabled = disabled || loading

  const base =
    'rounded-default transition cursor-pointer font-medium disabled:opacity-60 disabled:cursor-not-allowed'

  const variants: Record<ButtonVariant, string> = {
    primary: 'bg-primary text-white hover:bg-primary-hover hover:text-white',
    'outline-primary':
      'border border-primary text-primary hover:bg-primary hover:text-white',
    'outline-dark': 'border border-gray-800 text-gray-800 hover:bg-gray-100'
  }

  return (
     <Button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      variant="ghost"
      className={clsx(
        base,
        variants[variant],
        fullWidth && "w-full",
        className
      )}
    >
      {loading ? <Spinner /> : children}
    </Button>
  )
}
