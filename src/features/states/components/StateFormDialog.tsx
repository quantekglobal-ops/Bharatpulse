import Stack from '@mui/material/Stack'
import { useState } from 'react'
import { AppAlert } from '@/components/common/AppAlert'
import { AppButton } from '@/components/common/AppButton'
import { AppDialog } from '@/components/common/AppDialog'
import { AppSwitch } from '@/components/common/AppSwitch'
import { AppTextField } from '@/components/common/AppTextField'
import { MAX_LENGTH } from '@/constants/validation'
import { hasErrors, useFormState } from '@/hooks/useFormState'
import type { FormErrors } from '@/hooks/useFormState'
import type { State, StateInput } from '@/interfaces/location'
import { errorMessage } from '@/services/apiClient'
import { createState, updateState } from '@/services/stateService'
import { slugify } from '@/utils/slugify'
import { validateName, validateSlug } from '@/utils/validators'

interface StateFormDialogProps {
  open: boolean
  /** The state to edit, or null to add one. */
  state: State | null
  onClose: () => void
  onSaved: (state: State, added: boolean) => void
}

function validate(values: StateInput): FormErrors<StateInput> {
  return { name: validateName(values.name, 'state'), slug: validateSlug(values.slug) }
}

/**
 * The Add and Edit state popup. Give it a new `key` each time it opens, so it starts from the state given.
 * While adding, the slug follows the name until it is edited. While editing, it stays, so the app's links keep working.
 */
export function StateFormDialog({ open, state, onClose, onSaved }: StateFormDialogProps) {
  const adding = state === null
  const { values, errors, setErrors, setField } = useFormState<StateInput>(
    state ? { name: state.name, slug: state.slug, status: state.status } : { name: '', slug: '', status: 'active' },
  )
  const [slugEdited, setSlugEdited] = useState(!adding)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  const changeName = (name: string) => {
    setField('name', name)
    if (!slugEdited) setField('slug', slugify(name))
  }

  const submit = async () => {
    if (saving) return
    const found = validate(values)
    setErrors(found)
    setFormError(null)
    if (hasErrors(found)) return
    setSaving(true)
    try {
      const saved = adding ? await createState(values) : await updateState(state.id, values)
      onSaved(saved, adding)
    } catch (error) {
      setFormError(errorMessage(error))
      setSaving(false)
    }
  }

  return (
    <AppDialog
      open={open}
      title={adding ? 'Add State' : 'Edit State'}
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
            {adding ? 'Add State' : 'Save'}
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
          label="State name"
          required
          autoFocus
          value={values.name}
          onChange={(event) => changeName(event.target.value)}
          error={Boolean(errors.name)}
          helperText={errors.name}
          disabled={saving}
          slotProps={{ htmlInput: { maxLength: MAX_LENGTH.name } }}
        />
        <AppTextField
          label="Slug"
          required
          value={values.slug}
          onChange={(event) => {
            setSlugEdited(true)
            setField('slug', event.target.value)
          }}
          error={Boolean(errors.slug)}
          helperText={errors.slug ?? 'Part of the app’s web address, e.g. andhra-pradesh.'}
          disabled={saving}
          slotProps={{ htmlInput: { maxLength: MAX_LENGTH.slug, spellCheck: false } }}
        />
        <AppSwitch
          label={values.status === 'active' ? 'Active: shown in the app' : 'Inactive: hidden from the app'}
          checked={values.status === 'active'}
          color="success"
          disabled={saving}
          onChange={(checked) => setField('status', checked ? 'active' : 'inactive')}
        />
      </Stack>
    </AppDialog>
  )
}
