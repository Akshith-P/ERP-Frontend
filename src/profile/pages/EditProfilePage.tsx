import { useAuth } from '@/auth/hooks/useAuth'
import { useMasterData } from '@/master-data/context/MasterDataContext'
import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { getUserProfile, updateMyProfile } from '../services/profileService'
import { AppToast } from '@/components/common/AppToast'
import { AppInput } from '@/components/common/AppInput'
import { AppButton } from '@/components/common/AppButton'

import AppSelect from '@/components/common/AppSelect'
import AppLoader from '@/components/common/AppLoader'

interface FormState {
  firstName: string
  lastName: string
  employeeId: string
  email: string
  department: string
  designation: string
  custom_system_role: string
}

export default function EditProfilePage () {
  const navigate = useNavigate()
  const location = useLocation()
  const { updateUser } = useAuth()

  const {
    departments,
    systemRoles,
    loading: masterLoading
  } = useMasterData()

  const stateProfile = location.state?.profile

  const [form, setForm] = useState<FormState>({
    firstName: '',
    lastName: '',
    employeeId: '',
    email: '',
    department: '',
    designation: '',
    custom_system_role: ''
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!form.firstName.trim()) newErrors.firstName = 'First name is required'

    if (!form.lastName.trim()) newErrors.lastName = 'Last name is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  useEffect(() => {
    const hydrateForm = async () => {
      try {
        const profile = stateProfile ?? (await getUserProfile())

        const [firstName, ...lastNameParts] = profile.fullName.split(' ')

        const isSystemRole = systemRoles.includes(profile.role)

        setForm({
          firstName: firstName ?? '',
          lastName: lastNameParts.join(' ') ?? '',
          employeeId: profile.employeeId,
          email: profile.email,
          department: profile.department,
          designation: isSystemRole ? '' : profile.role,
          custom_system_role: isSystemRole ? profile.role : ''
        })
      } catch {
        AppToast.error('Failed to load profile details')
        navigate('/profile')
      } finally {
        setLoading(false)
      }
    }

    hydrateForm()
  }, [stateProfile, navigate, systemRoles])

  const handleSave = async () => {
    if (!validate()) return

    try {
      setSaving(true)

      await updateMyProfile({
        firstName: form.firstName,
        lastName: form.lastName
      })

      updateUser({
        fullName: `${form.firstName} ${form.lastName}`,
        email: form.email
      })

      AppToast.success('Profile updated successfully')
      navigate('/profile')
    } catch {
      AppToast.error('Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  if (loading || masterLoading) {
    return <AppLoader text='Loading profile details...' />
  }

  return (
    <div className='bg-white border border-border rounded-default p-6'>
      <div className='mb-6'>
        <h1 className='text-lg font-semibold text-gray-900'>
          Edit Profile Details
        </h1>
        <p className='text-sm text-gray-500'>
          Edit and save to make changes in profile
        </p>
      </div>

      <div className='grid grid-cols-2 gap-x-6 gap-y-5'>
        <AppInput
          label='First Name'
          required
          value={form.firstName}
          error={errors.firstName}
          success={form.firstName ? 'Valid First Name' : undefined}
          onChange={e => setForm({ ...form, firstName: e.target.value })}
        />

        <AppInput
          label='Last Name'
          required
          value={form.lastName}
          error={errors.lastName}
          success={form.lastName ? 'Valid Last Name' : undefined}
          onChange={e => setForm({ ...form, lastName: e.target.value })}
        />

        <AppInput label='Employee ID' value={form.employeeId} disabled />

        <AppInput label='Email ID' type='email' value={form.email} disabled />

        <AppSelect
          label='Department'
          value={form.department}
          disabled
          options={{
            default: departments.map(d => ({
              label: d,
              value: d
            }))
          }}
          onChange={value => setForm({ ...form, department: value })}
        />

        <AppSelect
          label='Role'
          value={form.custom_system_role || form.designation}
          disabled
          options={{
            system: systemRoles.map(r => ({
              label: r,
              value: r
            })),
          }}
          onChange={value => setForm({ ...form, custom_system_role: value })}
        />
      </div>

      <div className='mt-10 flex justify-end gap-4'>
        <AppButton
          variant='outline-primary'
          fullWidth={false}
          onClick={() => navigate('/profile')}
          disabled={saving}
          className='px-12'
        >
          Cancel
        </AppButton>

        <AppButton
          variant='primary'
          fullWidth={false}
          loading={saving}
          onClick={handleSave}
          className='px-6'
        >
          Save Changes
        </AppButton>
      </div>
    </div>
  )
}
