import { Search, Filter } from 'lucide-react'
import { AppInput } from '../AppInput'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuCheckboxItem,
  DropdownMenuItem
} from '@/components/ui/dropdown-menu'

interface FilterGroup {
  label: string
  key: string
  options: string[]
}

interface Props {
  title: string
  searchPlaceholder?: string
  searchValue?: string
  onSearchChange?: (value: string) => void
  filters?: FilterGroup[]
  selectedFilters?: Record<string, string[]>
  onFilterChange?: (key: string, value: string[]) => void
}

export default function DataTableToolbar ({
  title,
  searchPlaceholder = 'Search',
  searchValue = '',
  onSearchChange,
  filters,
  selectedFilters,
  onFilterChange
}: Props) {
  return (
    <div className='flex items-center justify-between'>
      <h3 className='text-base font-medium text-gray-900'>{title}</h3>

      <div className='flex items-center gap-2'>
        <div className='w-72 lg:w-80 xl:w-96'>
          <AppInput
            placeholder={searchPlaceholder}
            value={searchValue}
            onChange={e => onSearchChange?.(e.target.value)}
            inputIcon={<Search className='h-4 w-4' />}
          />
        </div>

        {filters && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className='h-10 w-10 border border-border rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-50'>
                <Filter className='h-4 w-4' />
              </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align='end'
              className='w-56 max-h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent'
            >
              {filters && (
                <>
                  <DropdownMenuItem
                    className='text-sm text-red-600 cursor-pointer'
                    onClick={() => {
                      const cleared: Record<string, string[]> = {}

                      filters.forEach(group => {
                        cleared[group.key] = []
                      })

                      Object.keys(cleared).forEach(key =>
                        onFilterChange?.(key, [])
                      )
                    }}
                  >
                    Clear All Filters
                  </DropdownMenuItem>

                  <div className='my-1 h-px bg-border' />
                </>
              )}

              {filters.map(group => (
                <DropdownMenuSub key={group.key}>
                  <DropdownMenuSubTrigger>{group.label}</DropdownMenuSubTrigger>

                  <DropdownMenuSubContent className='max-h-72 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent'>
                    {group.options.map(option => {
                      const checked =
                        selectedFilters?.[group.key]?.includes(option) ?? false

                      return (
                        <DropdownMenuCheckboxItem
                          key={option}
                          checked={checked}
                          onCheckedChange={checkedValue => {
                            const current = selectedFilters?.[group.key] ?? []

                            const updated = checkedValue
                              ? [...current, option]
                              : current.filter(v => v !== option)

                            onFilterChange?.(group.key, updated)
                          }}
                        >
                          {option}
                        </DropdownMenuCheckboxItem>
                      )
                    })}
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </div>
  )
}