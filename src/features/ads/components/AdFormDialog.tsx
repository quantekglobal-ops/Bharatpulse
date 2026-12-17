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
import { AppRadioGroup } from '@/components/common/AppRadioGroup'
import { AppSelect } from '@/components/common/AppSelect'
import { AppSwitch } from '@/components/common/AppSwitch'
import { AppTextField } from '@/components/common/AppTextField'
import { adPositions, adTypeHints, adTypeLabels, positionsOf } from '@/constants/adPositions'
import type { AdPositionKey, AdType } from '@/constants/adPositions'
import { AD_IMAGE_TYPES, MAX_AD_IMAGE_BYTES, MAX_LENGTH } from '@/constants/validation'
import { hasErrors, useFormState } from '@/hooks/useFormState'
import type { FormErrors } from '@/hooks/useFormState'
import type { Ad, AdInput } from '@/interfaces/ad'
import type { Category } from '@/interfaces/category'
import { adImageSrc, createAd, updateAd, uploadAdImage } from '@/services/adService'
import { errorMessage } from '@/services/apiClient'
import { adFormStyles as styles } from '@/theme/styles'
import { todayISO } from '@/utils/format'
import { validateText, validateUrl } from '@/utils/validators'

type Opens = 'category' | 'url'

/** The form's fields: drop-downs and date fields hold text, so "none" is an empty string here. */
type AdFormValues = Omit<AdInput, 'categoryId' | 'endDate'> & { categoryId: string; endDate: string; opens: Opens }

interface AdFormDialogProps {
  open: boolean
  /** The ad to edit, or null to add one. */
  ad: Ad | null
  categories: Category[]
  onClose: () => void
  onSaved: (ad: Ad, added: boolean) => void
}

const typeOptions = (Object.keys(adTypeLabels) as AdType[]).map((type) => ({ value: type, label: adTypeLabels[type] }))
const opensOptions = [
  { value: 'category', label: 'A category of the app' },
  { value: 'url', label: 'A web page' },
]
const ACCEPT = AD_IMAGE_TYPES.join(',')
const MAX_MB = MAX_AD_IMAGE_BYTES / 1024 / 1024
const isDay = (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value))

function validate(values: AdFormValues): FormErrors<AdFormValues> {
  const image = values.type === 'image'
  return {
    title: validateText(values.title, image ? 'ad name' : 'title', MAX_LENGTH.adTitle),
    image: image && !values.image ? 'Upload the banner.' : undefined,
    alt: image ? validateText(values.alt, 'picture description', MAX_LENGTH.alt) : undefined,
    badge: image ? undefined : validateText(values.badge, 'badge', MAX_LENGTH.adBadge),
    subtitle: image ? undefined : validateText(values.subtitle, 'subtitle', MAX_LENGTH.adSubtitle),
    categoryId: values.opens === 'category' && !values.categoryId ? 'Choose the category the ad opens.' : undefined,
    url: values.opens === 'url' ? (values.url.trim() ? validateUrl(values.url) : 'Enter the web page the ad opens.') : undefined,
    positions: values.positions.length === 0 ? 'Choose at least one place to show the ad.' : undefined,
    startDate: isDay(values.startDate) ? undefined : 'Choose the first day.',
    endDate:
      values.endDate && !isDay(values.endDate)
        ? 'Choose a valid day, or leave it empty.'
        : values.endDate && values.endDate < values.startDate
          ? 'The last day cannot be before the first day.'
          : undefined,
  }
}

const initialValues = (ad: Ad | null, today: string): AdFormValues =>
  ad
    ? {
        type: ad.type,
        title: ad.title,
        badge: ad.badge,
        subtitle: ad.subtitle,
        image: ad.image,
        mobileImage: ad.mobileImage,
        alt: ad.alt,
        url: ad.url,
        positions: ad.positions,
        startDate: ad.startDate,
        status: ad.status,
        categoryId: ad.categoryId ?? '',
        endDate: ad.endDate ?? '',
        opens: ad.categoryId ? 'category' : 'url',
      }
    : {
        type: 'image',
        title: '',
        badge: '',
        subtitle: '',
        image: '',
        mobileImage: '',
        alt: '',
        categoryId: '',
        url: '',
        opens: 'category',
        positions: [],
        startDate: today,
        endDate: '',
        status: 'active',
      }

/**
 * The Add and Edit ad popup: an image ad (uploaded banners) or a sponsored ad (a text card), where it shows, where it
 * leads and the days it runs. Give it a new `key` each time it opens, so it starts from the ad given.
 */
export function AdFormDialog({ open, ad, categories, onClose, onSaved }: AdFormDialogProps) {
  const adding = ad === null
  const today = todayISO()
  const { values, errors, setErrors, setField } = useFormState<AdFormValues>(initialValues(ad, today))
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const positionsLabelId = useId()
  const isImage = values.type === 'image'

  // Active categories, plus the one the ad already opens, so editing it does not lose it.
  const categoryOptions = useMemo(
    () =>
      categories
        .filter(({ id, status }) => status === 'active' || id === ad?.categoryId)
        .map(({ id, name }) => ({ value: id, label: name })),
    [categories, ad],
  )

  const changeType = (type: AdType) => {
    setField('type', type)
    // Positions show one kind of ad each; those of the other kind no longer apply.
    setField(
      'positions',
      values.positions.filter((key) => key in adPositions && adPositions[key as AdPositionKey].type === type),
    )
  }

  const togglePosition = (key: string, on: boolean) =>
    setField('positions', on ? [...values.positions, key] : values.positions.filter((item) => item !== key))

  const submit = async () => {
    if (saving) return
    const found = validate(values)
    setErrors(found)
    setFormError(null)
    if (hasErrors(found)) return
    const { opens, ...fields } = values
    const input: AdInput = {
      ...fields,
      categoryId: opens === 'category' ? fields.categoryId : null,
      url: opens === 'url' ? fields.url : '',
      endDate: fields.endDate || null,
      // In the app's screen order.
      positions: positionsOf(values.type).filter((key) => values.positions.includes(key)),
    }
    setSaving(true)
    try {
      const saved = adding ? await createAd(input) : await updateAd(ad.id, input)
      onSaved(saved, adding)
    } catch (error) {
      setFormError(errorMessage(error))
      setSaving(false)
    }
  }

  return (
    <AppDialog
      open={open}
      title={adding ? 'Add Ad' : 'Edit Ad'}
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
            {adding ? 'Add Ad' : 'Save'}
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
        <AppRadioGroup
          label="Display as"
          value={values.type}
          options={typeOptions}
          onChange={(type) => changeType(type as AdType)}
          helperText={adTypeHints[values.type]}
          disabled={saving}
        />
        <AppTextField
          label={isImage ? 'Ad name' : 'Title'}
          required
          autoFocus
          value={values.title}
          onChange={(event) => setField('title', event.target.value)}
          error={Boolean(errors.title)}
          helperText={
            errors.title ?? (isImage ? 'For this list only, e.g. Diwali gold offer.' : 'The card’s main line, e.g. 24K Gold at ₹1,30,490 / 10g Today.')
          }
          disabled={saving}
          slotProps={{ htmlInput: { maxLength: MAX_LENGTH.adTitle } }}
        />

        {isImage ? (
          <>
            <AppImageUpload
              label="Banner"
              required
              value={values.image}
              upload={uploadAdImage}
              onChange={(address) => setField('image', address)}
              previewSrc={adImageSrc}
              accept={ACCEPT}
              error={errors.image}
              helperText={`PNG, JPEG, WebP or GIF, up to ${MAX_MB} MB. About 1200 × 300 px; keep the message in the middle, as the edges may be cropped.`}
              disabled={saving}
            />
            <AppImageUpload
              label="Banner for phones (optional)"
              value={values.mobileImage}
              upload={uploadAdImage}
              onChange={(address) => setField('mobileImage', address)}
              previewSrc={adImageSrc}
              accept={ACCEPT}
              helperText="A simpler, larger-text version for small screens, about 800 × 400 px. Without it, phones show the banner above."
              disabled={saving}
            />
            <AppTextField
              label="What the banner says"
              required
              multiline
              minRows={2}
              value={values.alt}
              onChange={(event) => setField('alt', event.target.value)}
              error={Boolean(errors.alt)}
              helperText={errors.alt ?? 'Read out to people who cannot see the picture. Write its words, e.g. Daily Gold Rates: view today’s rates.'}
              disabled={saving}
              slotProps={{ htmlInput: { maxLength: MAX_LENGTH.alt } }}
            />
          </>
        ) : (
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <AppTextField
              label="Badge"
              required
              value={values.badge}
              onChange={(event) => setField('badge', event.target.value)}
              error={Boolean(errors.badge)}
              helperText={errors.badge ?? 'A word or two, e.g. Bullion Desk.'}
              disabled={saving}
              slotProps={{ htmlInput: { maxLength: MAX_LENGTH.adBadge } }}
            />
            <AppTextField
              label="Subtitle"
              required
              fullWidth
              value={values.subtitle}
              onChange={(event) => setField('subtitle', event.target.value)}
              error={Boolean(errors.subtitle)}
              helperText={errors.subtitle ?? 'One short line under the title.'}
              disabled={saving}
              slotProps={{ htmlInput: { maxLength: MAX_LENGTH.adSubtitle } }}
            />
          </Stack>
        )}

        <Box sx={styles.section}>
          <AppRadioGroup
            label="Opens"
            value={values.opens}
            options={opensOptions}
            onChange={(opens) => setField('opens', opens as Opens)}
            disabled={saving}
          />
        </Box>
        {values.opens === 'category' ? (
          <AppSelect
            label="Category"
            required
            value={values.categoryId}
            options={categoryOptions}
            onChange={(categoryId) => setField('categoryId', categoryId)}
            error={Boolean(errors.categoryId)}
            helperText={errors.categoryId ?? 'Price categories open on the prices in the visitor’s state.'}
            disabled={saving}
          />
        ) : (
          <AppTextField
            label="Web page"
            required
            type="url"
            value={values.url}
            onChange={(event) => setField('url', event.target.value)}
            error={Boolean(errors.url)}
            helperText={errors.url ?? 'The full address, starting with https://. It opens in a new tab.'}
            disabled={saving}
            slotProps={{ htmlInput: { maxLength: MAX_LENGTH.url, spellCheck: false } }}
          />
        )}

        <FormControl component="fieldset" required error={Boolean(errors.positions)} disabled={saving}>
          <FormLabel component="legend" id={positionsLabelId}>
            Show on
          </FormLabel>
          <Box sx={styles.positions}>
            {positionsOf(values.type).map((key) => (
              <AppCheckbox
                key={key}
                label={adPositions[key].label}
                checked={values.positions.includes(key)}
                onChange={(on) => togglePosition(key, on)}
                disabled={saving}
              />
            ))}
          </Box>
          <FormHelperText>
            {errors.positions ?? `Places that show ${isImage ? 'image' : 'sponsored'} ads. Tick several to run the ad on several screens.`}
          </FormHelperText>
        </FormControl>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <AppTextField
            label="Start date"
            type="date"
            required
            fullWidth
            value={values.startDate}
            onChange={(event) => setField('startDate', event.target.value)}
            error={Boolean(errors.startDate)}
            helperText={errors.startDate ?? 'The first day it shows.'}
            disabled={saving}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <AppTextField
            label="End date"
            type="date"
            fullWidth
            value={values.endDate}
            onChange={(event) => setField('endDate', event.target.value)}
            error={Boolean(errors.endDate)}
            helperText={errors.endDate ?? 'The last day it shows. Leave empty to run until switched off.'}
            disabled={saving}
            slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: values.startDate } }}
          />
        </Stack>

        <AppSwitch
          label={values.status === 'active' ? 'Active: shown in the app on its days' : 'Inactive: hidden from the app'}
          checked={values.status === 'active'}
          color="success"
          disabled={saving}
          onChange={(checked) => setField('status', checked ? 'active' : 'inactive')}
        />
      </Stack>
    </AppDialog>
  )
}
