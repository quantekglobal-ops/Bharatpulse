import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined'
import VisibilityIcon from '@mui/icons-material/Visibility'
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff'
import InputAdornment from '@mui/material/InputAdornment'
import Stack from '@mui/material/Stack'
import { useState } from 'react'
import { AppAlert } from '@/components/common/AppAlert'
import { AppButton } from '@/components/common/AppButton'
import { AppDialog } from '@/components/common/AppDialog'
import { AppIconButton } from '@/components/common/AppIconButton'
import { AppRadioGroup } from '@/components/common/AppRadioGroup'
import { AppSwitch } from '@/components/common/AppSwitch'
import { AppTextField } from '@/components/common/AppTextField'
import { MAX_PASSWORD_LENGTH, MIN_NEW_PASSWORD_LENGTH } from '@/constants/app'
import { MAX_LENGTH } from '@/constants/validation'
import { hasErrors, useFormState } from '@/hooks/useFormState'
import type { FormErrors } from '@/hooks/useFormState'
import { userRoleLabels, userRoles } from '@/interfaces/user'
import type { User, UserInput, UserRole } from '@/interfaces/user'
import { errorMessage } from '@/services/apiClient'
import { createUser, updateUser } from '@/services/userService'
import { validateEmail, validateName, validateNewPassword, validatePhone } from '@/utils/validators'

interface UserFormDialogProps {
  open: boolean
  /** The user to edit, or null to add one. */
  user: User | null
  onClose: () => void
  onSaved: (user: User, added: boolean) => void
}

const emptyUser: UserInput = { name: '', email: '', phone: '', role: 'admin', status: 'active', password: '' }

const roleOptions = userRoles.map((role) => ({ value: role, label: userRoleLabels[role] }))

function validate(values: UserInput, adding: boolean): FormErrors<UserInput> {
  return {
    name: validateName(values.name, 'full'),
    email: validateEmail(values.email),
    phone: validatePhone(values.phone),
    password: validateNewPassword(values.password, adding),
  }
}

/** The Add and Edit user popup. Give it a new `key` each time it opens, so it starts from the user given. */
export function UserFormDialog({ open, user, onClose, onSaved }: UserFormDialogProps) {
  const adding = user === null
  const { values, errors, setErrors, setField } = useFormState<UserInput>(
    user
      ? { name: user.name, email: user.email, phone: user.phone, role: user.role, status: user.status, password: '' }
      : emptyUser,
  )
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)

  const submit = async () => {
    if (saving) return
    const found = validate(values, adding)
    setErrors(found)
    setFormError(null)
    if (hasErrors(found)) return
    setSaving(true)
    try {
      const saved = adding ? await createUser(values) : await updateUser(user.id, values)
      onSaved(saved, adding)
    } catch (error) {
      setFormError(errorMessage(error))
      setSaving(false)
    }
  }

  return (
    <AppDialog
      open={open}
      title={adding ? 'Add User' : 'Edit User'}
      onClose={onClose}
      onSubmit={submit}
      busy={saving}
      maxWidth="sm"
      actions={
        <>
          <AppButton variant="text" onClick={onClose} disabled={saving}>
            Cancel
          </AppButton>
          <AppButton type="submit" loading={saving}>
            {adding ? 'Add User' : 'Save'}
          </AppButton>
        </>
      }
    >
      <Stack spacing={2.5}>
        {formError && (
          <AppAlert severity="error" role="alert">
            {formError}
          </AppAlert>
        )}
        <AppTextField
          label="Full name"
          required
          autoFocus
          autoComplete="off"
          value={values.name}
          onChange={(event) => setField('name', event.target.value)}
          error={Boolean(errors.name)}
          helperText={errors.name}
          disabled={saving}
          slotProps={{ htmlInput: { maxLength: MAX_LENGTH.name } }}
        />
        <AppTextField
          label="Email address"
          type="email"
          required
          autoComplete="off"
          value={values.email}
          onChange={(event) => setField('email', event.target.value)}
          error={Boolean(errors.email)}
          helperText={errors.email}
          disabled={saving}
          slotProps={{ htmlInput: { maxLength: MAX_LENGTH.email } }}
          startAdornment={
            <InputAdornment position="start">
              <EmailOutlinedIcon color="action" aria-hidden />
            </InputAdornment>
          }
        />
        <AppTextField
          label="Mobile number"
          type="tel"
          required
          autoComplete="off"
          value={values.phone}
          onChange={(event) => setField('phone', event.target.value)}
          error={Boolean(errors.phone)}
          helperText={errors.phone ?? '10 digits, e.g. 9876543210.'}
          disabled={saving}
          slotProps={{ htmlInput: { maxLength: MAX_LENGTH.phone, inputMode: 'tel' } }}
          startAdornment={
            <InputAdornment position="start">
              <PhoneOutlinedIcon color="action" aria-hidden />
            </InputAdornment>
          }
        />
        <AppTextField
          label={adding ? 'Password' : 'New password'}
          type={showPassword ? 'text' : 'password'}
          required={adding}
          autoComplete="new-password"
          value={values.password}
          onChange={(event) => setField('password', event.target.value)}
          error={Boolean(errors.password)}
          helperText={
            errors.password ??
            (adding
              ? `At least ${MIN_NEW_PASSWORD_LENGTH} characters. Share it with them privately.`
              : 'Leave empty to keep the current password. A new one signs them out everywhere.')
          }
          disabled={saving}
          slotProps={{ htmlInput: { maxLength: MAX_PASSWORD_LENGTH } }}
          startAdornment={
            <InputAdornment position="start">
              <LockOutlinedIcon color="action" aria-hidden />
            </InputAdornment>
          }
          endAdornment={
            <InputAdornment position="end">
              <AppIconButton
                label={showPassword ? 'Hide password' : 'Show password'}
                edge="end"
                onClick={() => setShowPassword((shown) => !shown)}
              >
                {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
              </AppIconButton>
            </InputAdornment>
          }
        />
        <AppRadioGroup
          label="Role"
          value={values.role}
          options={roleOptions}
          onChange={(role) => setField('role', role as UserRole)}
          helperText="Super Admins and Admins can both use the whole admin panel, including users."
          disabled={saving}
        />
        <AppSwitch
          label={values.status === 'active' ? 'Active: can sign in' : 'Inactive: cannot sign in'}
          checked={values.status === 'active'}
          color="success"
          disabled={saving}
          onChange={(checked) => setField('status', checked ? 'active' : 'inactive')}
        />
      </Stack>
    </AppDialog>
  )
}
