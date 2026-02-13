import { Input } from '@/components/ui/input'
import { useState } from 'react'
import { Eye, EyeOff, AlertCircle, CheckCircle2 } from 'lucide-react'
import clsx from 'clsx'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from '@/components/ui/tooltip'

interface AppInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  type?: 'text' | 'email' | 'password' | 'number' | 'textarea'
  placeholder?: string
  value?: string
  id?: string
  name?: string
  disabled?: boolean
  required?: boolean
  error?: string
  success?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  rightSlot?: React.ReactNode
  inputIcon?: React.ReactNode
}

export function AppInput ({
  label,
  type = 'text',
  placeholder,
  id,
  name,
  value,
  disabled = false,
  required = false,
  error,
  success,
  onChange,
  rightSlot,
  inputIcon,
  ...props
}: AppInputProps) {
  const isPassword = type === 'password'
  const [showPassword, setShowPassword] = useState(false)

  const state: 'error' | 'success' | 'default' =
    error ? 'error' : success ? 'success' : 'default'

  return (
    <div className='space-y-2'>
      {label && (
        <div className='flex items-center justify-between text-sm'>
          <label
            htmlFor={id}
            className='font-medium text-gray-900'
          >
            {label}
          </label>

          <div className='flex items-center gap-2'>
            {rightSlot}

            {required && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <span className='cursor-pointer'>
                    {state === 'error' && (
                      <AlertCircle className='h-4 w-4 text-red-500' />
                    )}
                    {state === 'success' && (
                      <CheckCircle2 className='h-4 w-4 text-green-500' />
                    )}
                    {state === 'default' && (
                      <AlertCircle className='h-4 w-4 text-gray-300' />
                    )}
                  </span>
                </TooltipTrigger>

                {(error || success || placeholder) && (
                  <TooltipContent side='top'>
                    <p className='text-xs'>
                      {error || success || placeholder}
                    </p>
                  </TooltipContent>
                )}
              </Tooltip>
            )}
          </div>
        </div>
      )}

      <div className='relative'>
        {inputIcon && (
          <div className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400'>
            {inputIcon}
          </div>
        )}

        <Input
          id={id}
          name={name}
          type={isPassword && showPassword ? 'text' : type}
          placeholder={placeholder}
          value={value}
          disabled={disabled}
          onChange={onChange}
          className={clsx(
            'w-full rounded-lg py-2 border bg-gray-50 focus:outline-none focus-visible:ring-2',
            inputIcon ? 'pl-10 pr-4' : 'px-4',
            state === 'error' &&
              'border-red-500 focus-visible:ring-red-500',
            state === 'success' &&
              'border-green-500 focus-visible:ring-green-500',
            state === 'default' &&
              'focus-visible:ring-indigo-500',
            disabled && 'bg-gray-100 cursor-not-allowed'
          )}
          {...props}
        />

        {isPassword && (
          <button
            type='button'
            onClick={() => setShowPassword(prev => !prev)}
            className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800'
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    </div>
  )
}