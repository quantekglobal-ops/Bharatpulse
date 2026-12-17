import Stack from '@mui/material/Stack'
import { useState } from 'react'
import { AppAlert } from '@/components/common/AppAlert'
import { AppCheckbox } from '@/components/common/AppCheckbox'
import { AppButton } from '@/components/common/AppButton'
import { AppDialog } from '@/components/common/AppDialog'
import { AppRadioGroup } from '@/components/common/AppRadioGroup'
import { AppSwitch } from '@/components/common/AppSwitch'
import { AppTextField } from '@/components/common/AppTextField'
import { DEFAULT_CATEGORY_COLOR, isTone } from '@/constants/categoryIcons'
import { MAX_LENGTH } from '@/constants/validation'
import { hasErrors, useFormState } from '@/hooks/useFormState'
import type { FormErrors } from '@/hooks/useFormState'
import type { Category, CategoryInput } from '@/interfaces/category'
import { errorMessage } from '@/services/apiClient'
import { createCategory, updateCategory } from '@/services/categoryService'
import { slugify } from '@/utils/slugify'
import { validateDescription, validateName, validateSlug } from '@/utils/validators'
import { validateIconCode } from '../validateIconCode'
import { CategoryLookFields } from './CategoryLookFields'

interface CategoryFormDialogProps {
  open: boolean
  /** The category to edit, or null to add one. */
  category: Category | null
  onClose: () => void
  onSaved: (category: Category, added: boolean) => void
}

const emptyCategory: CategoryInput = {
  name: '',
  slug: '',
  icon: '',
  color: DEFAULT_CATEGORY_COLOR,
  hasSubCategories: true,
  showGraph: false,
  description: '',
  status: 'active',
}

const YES = 'yes'
const NO = 'no'
const yesNoOptions = [
  { value: YES, label: 'Yes' },
  { value: NO, label: 'No' },
]

function validate(values: CategoryInput): FormErrors<CategoryInput> {
  return {
    name: validateName(values.name, 'category'),
    slug: validateSlug(values.slug),
    icon: validateIconCode(values.icon),
    description: validateDescription(values.description),
  }
}

/**
 * The Add and Edit category popup. Give it a new `key` each time it opens, so it starts from the category given.
 * While adding, the slug follows the name until it is edited. While editing, it stays, so the app's links keep working.
 */
export function CategoryFormDialog({ open, category, onClose, onSaved }: CategoryFormDialogProps) {
  const adding = category === null
  const { values, errors, setErrors, setField } = useFormState<CategoryInput>(
    category
      ? {
          name: category.name,
          slug: category.slug,
          icon: category.icon,
          // A colour the app does not have would leave the list blank.
          color: isTone(category.color) ? category.color : DEFAULT_CATEGORY_COLOR,
          hasSubCategories: category.hasSubCategories,
          showGraph: category.showGraph,
          description: category.description,
          status: category.status,
        }
      : emptyCategory,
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
      const saved = adding ? await createCategory(values) : await updateCategory(category.id, values)
      onSaved(saved, adding)
    } catch (error) {
      setFormError(errorMessage(error))
      setSaving(false)
    }
  }

  return (
    <AppDialog
      open={open}
      title={adding ? 'Add Category' : 'Edit Category'}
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
            {adding ? 'Add Category' : 'Save'}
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
          label="Category name"
          required
          autoFocus
          value={values.name}
          onChange={(event) => changeName(event.target.value)}
          error={Boolean(errors.name)}
          helperText={errors.name}
          disabled={saving}
          slotProps={{ htmlInput: { maxLength: MAX_LENGTH.name } }}
        />
        <CategoryLookFields
          name={values.name}
          icon={values.icon}
          color={values.color}
          onIconChange={(icon) => setField('icon', icon)}
          onColorChange={(color) => setField('color', color)}
          iconError={errors.icon}
          disabled={saving}
        />
        <AppRadioGroup
          label="Sub category"
          value={values.hasSubCategories ? YES : NO}
          options={yesNoOptions}
          onChange={(value) => setField('hasSubCategories', value === YES)}
          helperText={
            values.hasSubCategories
              ? 'Yes: the category is split into sub categories.'
              : 'No: the category has no sub categories and opens straight on its content.'
          }
          disabled={saving}
        />
        <AppCheckbox
          label="Show Graph"
          checked={values.showGraph}
          onChange={(checked) => setField('showGraph', checked)}
          helperText="Show a graph of how this category's prices change over time."
          disabled={saving}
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
          helperText={errors.slug ?? 'Part of the app’s web address, e.g. gold-silver.'}
          disabled={saving}
          slotProps={{ htmlInput: { maxLength: MAX_LENGTH.slug, spellCheck: false } }}
        />
        <AppTextField
          label="Description"
          multiline
          minRows={2}
          value={values.description}
          onChange={(event) => setField('description', event.target.value)}
          error={Boolean(errors.description)}
          helperText={errors.description ?? `Optional. Up to ${MAX_LENGTH.description} characters.`}
          disabled={saving}
          slotProps={{ htmlInput: { maxLength: MAX_LENGTH.description } }}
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
