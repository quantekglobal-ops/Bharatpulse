import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import LoginIcon from '@mui/icons-material/Login'
import VisibilityIcon from '@mui/icons-material/Visibility'
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff'
import InputAdornment from '@mui/material/InputAdornment'
import Stack from '@mui/material/Stack'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { AppAlert } from '@/components/common/AppAlert'
import { AppButton } from '@/components/common/AppButton'
import { AppIconButton } from '@/components/common/AppIconButton'
import { AppTextField } from '@/components/common/AppTextField'
import { MIN_PASSWORD_LENGTH } from '@/constants/app'
import type { LoginCredentials } from '@/interfaces/auth'
import { errorMessage } from '@/services/apiClient'
import { EMAIL_PATTERN } from '@/utils/validators'

type FieldErrors = Partial<Record<keyof LoginCredentials, string>>

function validate({ email, password }: LoginCredentials): FieldErrors {
  const errors: FieldErrors = {}
  if (!email.trim()) errors.email = 'Enter your email address.'
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Enter a valid email address, like name@example.com.'
  if (!password) errors.password = 'Enter your password.'
  else if (password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `The password has at least ${MIN_PASSWORD_LENGTH} characters.`
  }
  return errors
}

interface LoginFormProps {
  onSubmit: (credentials: LoginCredentials) => Promise<void>
}

/** Email and password, checked before they are sent. */
export function LoginForm({ onSubmit }: LoginFormProps) {
  const [values, setValues] = useState<LoginCredentials>({ email: '', password: '' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const change = (field: keyof LoginCredentials) => (value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    // A field's message goes once it is being corrected.
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submitting) return
    const found = validate(values)
    setErrors(found)
    setFormError(null)
    if (Object.keys(found).length > 0) return
    setSubmitting(true)
    try {
      await onSubmit(values)
    } catch (error) {
      setFormError(errorMessage(error))
      setValues((current) => ({ ...current, password: '' }))
      setSubmitting(false)
    }
  }

  return (
    <Stack component="form" noValidate spacing={2.5} onSubmit={submit} aria-label="Sign in">
      {formError && (
        <AppAlert severity="error" role="alert">
          {formError}
        </AppAlert>
      )}
      <AppTextField
        label="Email address"
        type="email"
        autoComplete="username"
        autoFocus
        required
        value={values.email}
        onChange={(event) => change('email')(event.target.value)}
        error={Boolean(errors.email)}
        helperText={errors.email}
        disabled={submitting}
        startAdornment={
          <InputAdornment position="start">
            <EmailOutlinedIcon color="action" aria-hidden />
          </InputAdornment>
        }
      />
      <AppTextField
        label="Password"
        type={showPassword ? 'text' : 'password'}
        autoComplete="current-password"
        required
        value={values.password}
        onChange={(event) => change('password')(event.target.value)}
        error={Boolean(errors.password)}
        helperText={errors.password}
        disabled={submitting}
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
      <AppButton type="submit" size="large" fullWidth loading={submitting} loadingPosition="start" startIcon={<LoginIcon />}>
        Sign in
      </AppButton>
    </Stack>
  )
}
