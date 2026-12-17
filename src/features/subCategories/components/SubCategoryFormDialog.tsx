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
import type { Category } from '@/interfaces/category'
import type { SubCategory, SubCategoryInput } from '@/interfaces/subCategory'
import { errorMessage } from '@/services/apiClient'
import { createSubCategory, updateSubCategory } from '@/services/subCategoryService'
import { slugify } from '@/utils/slugify'
import { validateName, validateSlug } from '@/utils/validators'

interface SubCategoryFormDialogProps {
  open: boolean
  /** The sub category to edit, or null to add one. */
  subCategory: SubCategory | null
  categories: Category[]
  /** Chosen at first when adding, e.g. the category the list is filtered by. */
  defaultCategoryId?: string
  onClose: () => void
  onSaved: (subCategory: SubCategory, added: boolean) => void
}

function validate(values: SubCategoryInput): FormErrors<SubCategoryInput> {
  return {
    categoryId: values.categoryId ? undefined : 'Choose the category it belongs to.',
    name: validateName(values.name, 'sub category'),
    slug: validateSlug(values.slug),
  }
}

/** Like the main app's ids: "fuel-prices" and "Petrol" make "fuel-prices-petrol". */
const autoSlug = (categorySlug: string | undefined, name: string) =>
  slugify(name) ? [categorySlug, slugify(name)].filter(Boolean).join('-') : ''

/**
 * The Add and Edit sub category popup. Give it a new `key` each time it opens, so it starts from the sub category given.
 * While adding, the slug follows the category and name until it is edited.
 */
export function SubCategoryFormDialog({
  open,
  subCategory,
  categories,
  defaultCategoryId = '',
  onClose,
  onSaved,
}: SubCategoryFormDialogProps) {
  const adding = subCategory === null
  const { values, errors, setErrors, setField } = useFormState<SubCategoryInput>(
    subCategory
      ? { categoryId: subCategory.categoryId, name: subCategory.name, slug: subCategory.slug, status: subCategory.status }
      : { categoryId: defaultCategoryId, name: '', slug: '', status: 'active' },
  )
  const [slugEdited, setSlugEdited] = useState(!adding)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  const slugOf = (categoryId: string) => categories.find(({ id }) => id === categoryId)?.slug

  // Only active categories that have sub categories, and the one a sub category is already in, so it can stay there.
  const categoryOptions = useMemo(
    () =>
      categories
        .filter(({ id, status, hasSubCategories }) => (status === 'active' && hasSubCategories) || id === subCategory?.categoryId)
        .map(({ id, name, status }) => ({ value: id, label: status === 'active' ? name : `${name} (inactive)` })),
    [categories, subCategory],
  )

  const changeCategory = (categoryId: string) => {
    setField('categoryId', categoryId)
    if (!slugEdited) setField('slug', autoSlug(slugOf(categoryId), values.name))
  }

  const changeName = (name: string) => {
    setField('name', name)
    if (!slugEdited) setField('slug', autoSlug(slugOf(values.categoryId), name))
  }

  const submit = async () => {
    if (saving) return
    const found = validate(values)
    setErrors(found)
    setFormError(null)
    if (hasErrors(found)) return
    setSaving(true)
    try {
      const saved = adding ? await createSubCategory(values) : await updateSubCategory(subCategory.id, values)
      onSaved(saved, adding)
    } catch (error) {
      setFormError(errorMessage(error))
      setSaving(false)
    }
  }

  return (
    <AppDialog
      open={open}
      title={adding ? 'Add Sub Category' : 'Edit Sub Category'}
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
            {adding ? 'Add Sub Category' : 'Save'}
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
          label="Category"
          required
          value={values.categoryId}
          options={categoryOptions}
          onChange={changeCategory}
          error={Boolean(errors.categoryId)}
          helperText={errors.categoryId}
          disabled={saving}
        />
        <AppTextField
          label="Sub category name"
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
          helperText={errors.slug ?? 'Part of the app’s web address, e.g. fuel-prices-petrol.'}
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
