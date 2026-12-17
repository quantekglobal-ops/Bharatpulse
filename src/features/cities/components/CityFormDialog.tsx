import Stack from '@mui/material/Stack'
import { useMemo, useState } from 'react'
import { AppAlert } from '@/components/common/AppAlert'
import { AppButton } from '@/components/common/AppButton'
import { AppDialog } from '@/components/common/AppDialog'
import { AppSelect } from '@/components/common/AppSelect'
import { AppSwitch } from '@/components/common/AppSwitch'
import { AppTextField } from '@/components/common/AppTextField'
import { MAX_LENGTH } from '@/constants/validation'
import { hasErrors, useFormState } from '@/hooks/useFormState'
import type { FormErrors } from '@/hooks/useFormState'
import type { City, CityInput, State } from '@/interfaces/location'
import { errorMessage } from '@/services/apiClient'
import { createCity, updateCity } from '@/services/cityService'
import { slugify } from '@/utils/slugify'
import { validateName, validateSlug } from '@/utils/validators'

interface CityFormDialogProps {
  open: boolean
  /** The city to edit, or null to add one. */
  city: City | null
  states: State[]
  /** Chosen at first when adding, e.g. the state the list is filtered by. */
  defaultStateId?: string
  onClose: () => void
  onSaved: (city: City, added: boolean) => void
}

function validate(values: CityInput): FormErrors<CityInput> {
  return {
    stateId: values.stateId ? undefined : 'Choose the state it is in.',
    name: validateName(values.name, 'city'),
    slug: validateSlug(values.slug),
  }
}

/**
 * The Add and Edit city popup. Give it a new `key` each time it opens, so it starts from the city given.
 * While adding, the slug follows the name until it is edited. While editing, it stays, so the app's links keep working.
 */
export function CityFormDialog({ open, city, states, defaultStateId = '', onClose, onSaved }: CityFormDialogProps) {
  const adding = city === null
  const { values, errors, setErrors, setField } = useFormState<CityInput>(
    city
      ? { stateId: city.stateId, name: city.name, slug: city.slug, status: city.status }
      : { stateId: defaultStateId, name: '', slug: '', status: 'active' },
  )
  const [slugEdited, setSlugEdited] = useState(!adding)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  // Inactive states are offered only to a city already in one, so it can stay there.
  const stateOptions = useMemo(
    () =>
      states
        .filter(({ id, status }) => status === 'active' || id === city?.stateId)
        .map(({ id, name, status }) => ({ value: id, label: status === 'active' ? name : `${name} (inactive)` })),
    [states, city],
  )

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
      const saved = adding ? await createCity(values) : await updateCity(city.id, values)
      onSaved(saved, adding)
    } catch (error) {
      setFormError(errorMessage(error))
      setSaving(false)
    }
  }

  return (
    <AppDialog
      open={open}
      title={adding ? 'Add City' : 'Edit City'}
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
            {adding ? 'Add City' : 'Save'}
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
        <AppSelect
          label="State"
          required
          value={values.stateId}
          options={stateOptions}
          onChange={(stateId) => setField('stateId', stateId)}
          error={Boolean(errors.stateId)}
          helperText={errors.stateId}
          disabled={saving}
        />
        <AppTextField
          label="City name"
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
          helperText={errors.slug ?? 'Part of the app’s web address, e.g. hyderabad.'}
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
