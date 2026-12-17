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
import type { NewsArticle, NewsInput } from '@/interfaces/news'
import type { SubCategory } from '@/interfaces/subCategory'
import { errorMessage } from '@/services/apiClient'
import { createNews, updateNews } from '@/services/newsService'
import { todayISO } from '@/utils/format'
import { validateDay, validateText, validateUrl } from '@/utils/validators'

/** Stands for "no sub category" in the drop-down, which cannot hold null. */
const WHOLE_CATEGORY = ''

interface NewsFormDialogProps {
  open: boolean
  /** The article to edit, or null to add one. */
  article: NewsArticle | null
  categories: Category[]
  subCategories: SubCategory[]
  /** Chosen at first when adding, e.g. the category the list is filtered by. */
  defaultCategoryId?: string
  onClose: () => void
  onSaved: (article: NewsArticle, added: boolean) => void
}

type NewsFormValues = Omit<NewsInput, 'subCategoryId'> & { subCategoryId: string }

function validate(values: NewsFormValues, today: string): FormErrors<NewsFormValues> {
  return {
    categoryId: values.categoryId ? undefined : 'Choose the category.',
    headline: validateText(values.headline, 'headline', MAX_LENGTH.headline),
    summary: validateText(values.summary, 'summary', MAX_LENGTH.summary),
    source: validateText(values.source, 'source', MAX_LENGTH.source),
    sourceUrl: validateUrl(values.sourceUrl),
    publishedOn: validateDay(values.publishedOn, today),
  }
}

/** The Add and Edit news popup. Give it a new `key` each time it opens, so it starts from the article given. */
export function NewsFormDialog({
  open,
  article,
  categories,
  subCategories,
  defaultCategoryId = '',
  onClose,
  onSaved,
}: NewsFormDialogProps) {
  const adding = article === null
  const today = todayISO()
  const { values, errors, setErrors, setField } = useFormState<NewsFormValues>(
    article
      ? {
          categoryId: article.categoryId,
          subCategoryId: article.subCategoryId ?? WHOLE_CATEGORY,
          headline: article.headline,
          summary: article.summary,
          source: article.source,
          sourceUrl: article.sourceUrl,
          publishedOn: article.publishedOn,
          status: article.status,
        }
      : {
          categoryId: defaultCategoryId,
          subCategoryId: WHOLE_CATEGORY,
          headline: '',
          summary: '',
          source: '',
          sourceUrl: '',
          publishedOn: today,
          status: 'active',
        },
  )
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  // Active choices only, plus the ones the article already has, so editing it does not lose them.
  const categoryOptions = useMemo(
    () =>
      categories
        .filter(({ id, status }) => status === 'active' || id === article?.categoryId)
        .map(({ id, name }) => ({ value: id, label: name })),
    [categories, article],
  )

  const subCategoryOptions = useMemo(
    () => [
      { value: WHOLE_CATEGORY, label: 'None: the whole category' },
      ...subCategories
        .filter(
          ({ id, categoryId, status }) =>
            categoryId === values.categoryId && (status === 'active' || id === article?.subCategoryId),
        )
        .map(({ id, name }) => ({ value: id, label: name })),
    ],
    [subCategories, values.categoryId, article],
  )

  const changeCategory = (categoryId: string) => {
    setField('categoryId', categoryId)
    // The sub category belonged to the old category.
    setField('subCategoryId', WHOLE_CATEGORY)
  }

  const submit = async () => {
    if (saving) return
    const found = validate(values, today)
    setErrors(found)
    setFormError(null)
    if (hasErrors(found)) return
    const input: NewsInput = { ...values, subCategoryId: values.subCategoryId || null }
    setSaving(true)
    try {
      const saved = adding ? await createNews(input) : await updateNews(article.id, input)
      onSaved(saved, adding)
    } catch (error) {
      setFormError(errorMessage(error))
      setSaving(false)
    }
  }

  return (
    <AppDialog
      open={open}
      title={adding ? 'Add News' : 'Edit News'}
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
            {adding ? 'Add News' : 'Save'}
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
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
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
          <AppSelect
            label="Sub category"
            value={values.subCategoryId}
            options={subCategoryOptions}
            onChange={(subCategoryId) => setField('subCategoryId', subCategoryId)}
            disabled={saving || !values.categoryId}
          />
        </Stack>
        <AppTextField
          label="Headline"
          required
          autoFocus
          value={values.headline}
          onChange={(event) => setField('headline', event.target.value)}
          error={Boolean(errors.headline)}
          helperText={errors.headline}
          disabled={saving}
          slotProps={{ htmlInput: { maxLength: MAX_LENGTH.headline } }}
        />
        <AppTextField
          label="Summary"
          required
          multiline
          minRows={3}
          value={values.summary}
          onChange={(event) => setField('summary', event.target.value)}
          error={Boolean(errors.summary)}
          helperText={errors.summary ?? `A sentence or two shown under the headline. Up to ${MAX_LENGTH.summary} characters.`}
          disabled={saving}
          slotProps={{ htmlInput: { maxLength: MAX_LENGTH.summary } }}
        />
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <AppTextField
            label="Source"
            required
            value={values.source}
            onChange={(event) => setField('source', event.target.value)}
            error={Boolean(errors.source)}
            helperText={errors.source ?? 'Who published it, e.g. The Hindu.'}
            disabled={saving}
            slotProps={{ htmlInput: { maxLength: MAX_LENGTH.source } }}
          />
          <AppTextField
            label="Published on"
            type="date"
            required
            value={values.publishedOn}
            onChange={(event) => setField('publishedOn', event.target.value)}
            error={Boolean(errors.publishedOn)}
            helperText={errors.publishedOn}
            disabled={saving}
            slotProps={{ inputLabel: { shrink: true }, htmlInput: { max: today } }}
          />
        </Stack>
        <AppTextField
          label="Link to the full story"
          type="url"
          value={values.sourceUrl}
          onChange={(event) => setField('sourceUrl', event.target.value)}
          error={Boolean(errors.sourceUrl)}
          helperText={errors.sourceUrl ?? 'Optional, e.g. https://www.thehindu.com/…'}
          disabled={saving}
          slotProps={{ htmlInput: { maxLength: MAX_LENGTH.url, spellCheck: false } }}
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
