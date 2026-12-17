import Box from '@mui/material/Box'
import FormControl from '@mui/material/FormControl'
import FormHelperText from '@mui/material/FormHelperText'
import FormLabel from '@mui/material/FormLabel'
import Stack from '@mui/material/Stack'
import { useId, useMemo, useState } from 'react'
import { AppAlert } from '@/components/common/AppAlert'
import { AppButton } from '@/components/common/AppButton'
import { AppCheckbox } from '@/components/common/AppCheckbox'
import { AppDialog } from '@/components/common/AppDialog'
import { AppImageUpload } from '@/components/common/AppImageUpload'
import { AppSelect } from '@/components/common/AppSelect'
import { AppSwitch } from '@/components/common/AppSwitch'
import { AppTextField } from '@/components/common/AppTextField'
import { MAIN_APP_URL } from '@/constants/app'
import { SEO_LENGTH, seoPageKeys, seoPages } from '@/constants/seoPages'
import type { SeoPageKey, SeoPlaceholder } from '@/constants/seoPages'
import { AD_IMAGE_TYPES, MAX_AD_IMAGE_BYTES } from '@/constants/validation'
import { hasErrors, useFormState } from '@/hooks/useFormState'
import type { FormErrors } from '@/hooks/useFormState'
import type { SeoMeta, SeoMetaInput } from '@/interfaces/seo'
import { errorMessage } from '@/services/apiClient'
import { createSeo, updateSeo } from '@/services/seoService'
import { imageSrc, uploadImage } from '@/services/uploadService'
import { seoFormStyles as styles } from '@/theme/styles'
import { formatDay, todayISO } from '@/utils/format'
import { fillPlaceholders, unknownPlaceholders } from '@/utils/seo'
import { validateUrl } from '@/utils/validators'
import { PlaceholderChips } from './PlaceholderChips'
import { SerpPreview } from './SerpPreview'

type SeoFormValues = SeoMetaInput
/** The fields placeholders can be inserted into. */
type TextField = 'title' | 'description' | 'keywords'

interface SeoFormDialogProps {
  open: boolean
  /** The entry to edit, or null to add one. */
  meta: SeoMeta | null
  /** The page types that already have meta data: each can have only one entry. */
  usedPages: SeoPageKey[]
  onClose: () => void
  onSaved: (meta: SeoMeta, added: boolean) => void
}

const UPLOAD_ENDPOINT = '/admin/uploads/seo'
const MAX_MB = MAX_AD_IMAGE_BYTES / 1024 / 1024

/** Example names for the preview. */
const EXAMPLE = { state: 'Telangana', city: 'Hyderabad', category: 'Fuel & Gas', subcategory: 'Petrol' }

/** An example address of the page type, for the preview, e.g. /states/telangana/fuel-prices. */
const examplePath = (page: SeoPageKey) =>
  seoPages[page].pattern
    .replace(':state', 'telangana')
    .replace(':city', 'hyderabad')
    .replace(':category', 'fuel-prices')
    .replace(':subcategory', 'petrol')

/** "54 / 60 characters", and a warning once search engines would cut the text off. */
function lengthHint(text: string, ideal: number, hint: string) {
  const length = text.trim().length
  const counter = `${length} / ${ideal} characters`
  return length > ideal ? `${counter}. Search engines may cut off the end.` : `${counter}. ${hint}`
}

function validate(values: SeoFormValues): FormErrors<SeoFormValues> {
  const unknown = (text: string) => {
    const names = unknownPlaceholders(text, values.page)
    return names.length
      ? `This page cannot fill ${names.map((name) => `{${name}}`).join(', ')}. Use the placeholders listed above.`
      : undefined
  }
  const title = values.title.trim()
  const description = values.description.trim()
  return {
    title: !title
      ? 'Enter the page title.'
      : title.length > SEO_LENGTH.title
        ? `Keep the title to ${SEO_LENGTH.title} characters.`
        : unknown(title),
    description: !description
      ? 'Enter the description.'
      : description.length > SEO_LENGTH.description
        ? `Keep the description to ${SEO_LENGTH.description} characters.`
        : unknown(description),
    keywords: values.keywords.length > SEO_LENGTH.keywords ? `Keep the keywords to ${SEO_LENGTH.keywords} characters.` : unknown(values.keywords),
    canonicalUrl: validateUrl(values.canonicalUrl),
  }
}

const initialValues = (meta: SeoMeta | null, firstPage: SeoPageKey): SeoFormValues =>
  meta
    ? {
        page: meta.page,
        path: '',
        title: meta.title,
        description: meta.description,
        keywords: meta.keywords,
        canonicalUrl: meta.canonicalUrl,
        ogImage: meta.ogImage,
        index: meta.index,
        follow: meta.follow,
        status: meta.status,
      }
    : {
        page: firstPage,
        path: '',
        title: '',
        description: '',
        keywords: '',
        canonicalUrl: '',
        ogImage: '',
        index: true,
        follow: true,
        status: 'active',
      }

/**
 * The Add and Edit SEO popup: a page type's meta data, used on every address of that page, with placeholders that
 * each address fills in, and a preview of the search result. Give it a new `key` each time it opens.
 */
export function SeoFormDialog({ open, meta, usedPages, onClose, onSaved }: SeoFormDialogProps) {
  const adding = meta === null
  // A page type can be chosen if it has no meta data yet, or it is the one being edited.
  const pageOptions = useMemo(
    () =>
      seoPageKeys
        .filter((key) => key === meta?.page || !usedPages.includes(key))
        .map((key) => ({ value: key, label: `${seoPages[key].label} (${seoPages[key].pattern})` })),
    [meta, usedPages],
  )
  const { values, errors, setErrors, setField } = useFormState<SeoFormValues>(initialValues(meta, (pageOptions[0]?.value ?? 'home') as SeoPageKey))
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const idPrefix = useId()
  // Where the cursor was in the field last typed in, for inserting placeholders there.
  const [cursor, setCursor] = useState<{ field: TextField; start: number; end: number } | null>(null)
  const page = seoPages[values.page]

  const changePage = (key: SeoPageKey) => {
    setField('page', key)
    if (adding) setField('index', !('defaultNoIndex' in seoPages[key]))
  }

  const fieldId = (field: TextField) => `${idPrefix}-${field}`

  /** Puts {name} where the cursor was in the field last typed in (the title at first), then puts the cursor after it. */
  const insert = (name: SeoPlaceholder) => {
    const field = cursor?.field ?? 'title'
    const text = values[field]
    const token = `{${name}}`
    const start = Math.min(cursor?.start ?? text.length, text.length)
    const end = Math.min(cursor?.end ?? text.length, text.length)
    const position = start + token.length
    setField(field, `${text.slice(0, start)}${token}${text.slice(end)}`)
    setCursor({ field, start: position, end: position })
    requestAnimationFrame(() => {
      const element = document.getElementById(fieldId(field))
      if (element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement) {
        element.focus()
        element.setSelectionRange(position, position)
      }
    })
  }

  /** Keeps track of the cursor in a field that takes placeholders. */
  const fieldProps = (field: TextField) => ({
    id: fieldId(field),
    onSelect: (event: React.SyntheticEvent<HTMLDivElement>) => {
      const target = event.target as HTMLInputElement | HTMLTextAreaElement
      setCursor({ field, start: target.selectionStart ?? 0, end: target.selectionEnd ?? 0 })
    },
  })

  // The preview fills placeholders with example names.
  const names = { site: 'infonow', date: formatDay(todayISO()), ...EXAMPLE }
  const previewPath = examplePath(values.page)
  const host = MAIN_APP_URL.replace(/^https?:\/\//, '').replace(/\/$/, '')
  const previewUrl = [host, ...previewPath.split('/').filter(Boolean)].join(' › ')

  const submit = async () => {
    if (saving) return
    const found = validate(values)
    setErrors(found)
    setFormError(null)
    if (hasErrors(found)) return
    const input: SeoMetaInput = { ...values, path: '' }
    setSaving(true)
    try {
      const saved = adding ? await createSeo(input) : await updateSeo(meta.id, input)
      onSaved(saved, adding)
    } catch (error) {
      setFormError(errorMessage(error))
      setSaving(false)
    }
  }

  return (
    <AppDialog
      open={open}
      title={adding ? 'Add SEO Meta Data' : 'Edit SEO Meta Data'}
      onClose={onClose}
      onSubmit={submit}
      busy={saving}
      maxWidth="md"
      actions={
        <>
          <AppButton variant="text" onClick={onClose} disabled={saving}>
            Cancel
          </AppButton>
          <AppButton type="submit" loading={saving}>
            {adding ? 'Add' : 'Save'}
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
          label="Page"
          required
          value={values.page}
          options={pageOptions}
          onChange={(key) => changePage(key as SeoPageKey)}
          helperText={
            adding
              ? 'The page of the main app, by its address. The meta data is used on every address of it; parts after a colon vary, e.g. :state. Pages that already have meta data are not listed.'
              : 'The page of the main app, by its address. The meta data is used on every address of it; parts after a colon vary, e.g. :state.'
          }
          disabled={saving}
        />
        <PlaceholderChips placeholders={page.placeholders} onInsert={insert} disabled={saving} />

        <AppTextField
          label="Page title"
          required
          autoFocus
          value={values.title}
          onChange={(event) => setField('title', event.target.value)}
          error={Boolean(errors.title)}
          helperText={errors.title ?? lengthHint(fillPlaceholders(values.title, names), SEO_LENGTH.titleIdeal, 'Counted with the placeholders filled in.')}
          disabled={saving}
          slotProps={{ htmlInput: { maxLength: SEO_LENGTH.title } }}
          {...fieldProps('title')}
        />
        <AppTextField
          label="Meta description"
          required
          multiline
          minRows={2}
          value={values.description}
          onChange={(event) => setField('description', event.target.value)}
          error={Boolean(errors.description)}
          helperText={
            errors.description ??
            lengthHint(fillPlaceholders(values.description, names), SEO_LENGTH.descriptionIdeal, 'Shown under the title in search results.')
          }
          disabled={saving}
          slotProps={{ htmlInput: { maxLength: SEO_LENGTH.description } }}
          {...fieldProps('description')}
        />
        <AppTextField
          label="Keywords"
          value={values.keywords}
          onChange={(event) => setField('keywords', event.target.value)}
          error={Boolean(errors.keywords)}
          helperText={errors.keywords ?? 'Optional, separated by commas. Google ignores them; some other search engines use them.'}
          disabled={saving}
          slotProps={{ htmlInput: { maxLength: SEO_LENGTH.keywords } }}
          {...fieldProps('keywords')}
        />

        <SerpPreview
          url={previewUrl}
          title={fillPlaceholders(values.title, names)}
          description={fillPlaceholders(values.description, names)}
          caption="Search result preview, with example names"
        />

        <AppTextField
          label="Canonical URL"
          type="url"
          value={values.canonicalUrl}
          onChange={(event) => setField('canonicalUrl', event.target.value)}
          error={Boolean(errors.canonicalUrl)}
          helperText={errors.canonicalUrl ?? 'Optional. The preferred address when other addresses show the same content. Empty: the page’s own address.'}
          disabled={saving}
          slotProps={{ htmlInput: { maxLength: SEO_LENGTH.url, spellCheck: false } }}
        />
        <AppImageUpload
          label="Share picture (optional)"
          value={values.ogImage}
          upload={(file) => uploadImage(UPLOAD_ENDPOINT, file)}
          onChange={(address) => setField('ogImage', address)}
          previewSrc={imageSrc}
          accept={AD_IMAGE_TYPES.join(',')}
          helperText={`Shown when the page is shared on WhatsApp, Facebook or X. 1200 × 630 px, PNG, JPEG, WebP or GIF, up to ${MAX_MB} MB. Empty: the site's default.`}
          disabled={saving}
        />

        <FormControl component="fieldset" disabled={saving}>
          <FormLabel component="legend">Search engines</FormLabel>
          <Box sx={styles.robots}>
            <AppCheckbox
              label="List this page in search results (index)"
              checked={values.index}
              onChange={(checked) => setField('index', checked)}
              disabled={saving}
            />
            <AppCheckbox
              label="Follow its links (follow)"
              checked={values.follow}
              onChange={(checked) => setField('follow', checked)}
              disabled={saving}
            />
          </Box>
          <FormHelperText>
            Untick "index" for pages that only matter to the visitor, such as Favourites. The page gets
            {' '}
            <code>{`robots: ${values.index ? 'index' : 'noindex'}, ${values.follow ? 'follow' : 'nofollow'}`}</code>.
          </FormHelperText>
        </FormControl>

        <AppSwitch
          label={values.status === 'active' ? 'Active: used by the app' : 'Inactive: the app uses the default instead'}
          checked={values.status === 'active'}
          color="success"
          disabled={saving}
          onChange={(checked) => setField('status', checked ? 'active' : 'inactive')}
        />
      </Stack>
    </AppDialog>
  )
}
