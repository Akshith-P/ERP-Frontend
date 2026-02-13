import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectLabel
} from '@/components/ui/select'
import { AlertCircle, CheckCircle2 } from 'lucide-react'
import clsx from 'clsx'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from '@/components/ui/tooltip'

export type SelectOption = {
  label: string
  value: string
}

interface AppSelectProps {
  label: string
  value?: string
  placeholder?: string
  options: {
    system?: SelectOption[]
    custom?: SelectOption[]
    default?: SelectOption[]
  }
  onChange?: (value: string) => void
  error?: string
  success?: string
  disabled?: boolean
}

export default function AppSelect ({
  label,
  value,
  placeholder = 'Select',
  options,
  onChange,
  error,
  success,
  disabled = false
}: AppSelectProps) {
  const state: 'error' | 'success' | 'default' = error
    ? 'error'
    : success
    ? 'success'
    : 'default'

  const isGrouped =
    Boolean(options.system && options.system.length) ||
    Boolean(options.custom && options.custom.length)

  return (
    <div className='flex flex-col gap-1 self-start'>
      <div className='flex items-center justify-between'>
        <label className='text-sm font-medium text-gray-900'>{label}</label>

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
              <p className='text-xs py-2'>{error ?? success ?? placeholder}</p>
            </TooltipContent>
          )}
        </Tooltip>
      </div>
      <Select value={value} onValueChange={onChange} disabled={disabled}>
        <SelectTrigger
          className={clsx(
            'bg-gray-50 w-full',
            state === 'error' && 'border-red-500 focus:ring-red-500',
            state === 'success' && 'border-green-500 focus:ring-green-500'
          )}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>

        <SelectContent className='max-h-56 overflow-y-auto rounded-lg border bg-white shadow-md'>
          {isGrouped && options.system && options.system.length > 0 && (
            <SelectGroup>
              <SelectLabel className='text-xs text-gray-500'>
                System Roles
              </SelectLabel>
              {options.system.map(opt => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectGroup>
          )}

          {isGrouped && options.custom && options.custom.length > 0 && (
            <SelectGroup>
              <SelectLabel className='text-xs text-gray-500 mt-2'>
                Custom Roles
              </SelectLabel>
              {options.custom.map(opt => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectGroup>
          )}

          {!isGrouped && (
            <SelectGroup>
              <SelectLabel className='text-xs text-gray-500'>
                {placeholder}
              </SelectLabel>

              {options.default?.map(opt => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectGroup>
          )}
        </SelectContent>
      </Select>
    </div>
  )
}
