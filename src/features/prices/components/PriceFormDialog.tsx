import InputAdornment from '@mui/material/InputAdornment'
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
import type { City, State } from '@/interfaces/location'
import type { PriceEntry, PriceInput } from '@/interfaces/price'
import type { SubCategory } from '@/interfaces/subCategory'
import { errorMessage } from '@/services/apiClient'
import { createPrice, updatePrice } from '@/services/priceService'
import { todayISO } from '@/utils/format'
import { validateDay, validateName, validatePrice } from '@/utils/validators'

/** Stands for "no state" or "no city" in the drop-downs, which cannot hold null. */
const ALL = ''

interface PriceFormDialogProps {
  open: boolean
  /** The price to edit, or null to add one. */
  price: PriceEntry | null
  categories: Category[]
  subCategories: SubCategory[]
  states: State[]
  cities: City[]
  /** Chosen at first when adding, e.g. the sub category the list is filtered by. */
  defaultSubCategoryId?: string
  onClose: () => void
  onSaved: (price: PriceEntry, added: boolean) => void
}

/** The price is typed as text and turned into a number on saving; place ids use ALL for none. */
type PriceFormValues = Omit<PriceInput, 'price' | 'stateId' | 'cityId'> & { price: string; stateId: string; cityId: string }

function validate(values: PriceFormValues, today: string): FormErrors<PriceFormValues> {
  return {
    subCategoryId: values.subCategoryId ? undefined : 'Choose the sub category.',
    itemName: validateName(values.itemName, 'item'),
    unit: values.unit.trim().length > MAX_LENGTH.unit ? `Keep the unit to ${MAX_LENGTH.unit} characters.` : undefined,
    price: validatePrice(values.price),
    date: validateDay(values.date, today),
  }
}

/** The Add and Edit price popup. Give it a new `key` each time it opens, so it starts from the price given. */
export function PriceFormDialog({
  open,
  price,
  categories,
  subCategories,
  states,
  cities,
  defaultSubCategoryId = '',
  onClose,
  onSaved,
}: PriceFormDialogProps) {
  const adding = price === null
  const today = todayISO()
  const { values, errors, setErrors, setField } = useFormState<PriceFormValues>(
    price
      ? {
          subCategoryId: price.subCategoryId,
          itemName: price.itemName,
          unit: price.unit,
          price: String(price.price),
          stateId: price.stateId ?? ALL,
          cityId: price.cityId ?? ALL,
          date: price.date,
          status: price.status,
        }
      : { subCategoryId: defaultSubCategoryId, itemName: '', unit: '', price: '', stateId: ALL, cityId: ALL, date: today, status: 'active' },
  )
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  // Active choices only, plus the ones the price already has, so editing it does not lose them.
  const subCategoryOptions = useMemo(() => {
    const categoryName = new Map(categories.map(({ id, name }) => [id, name]))
    return subCategories
      .filter(({ id, status }) => status === 'active' || id === price?.subCategoryId)
      .map(({ id, name, categoryId }) => ({ value: id, label: `${categoryName.get(categoryId) ?? 'Unknown'} › ${name}` }))
      .sort((a, b) => a.label.localeCompare(b.label))
  }, [categories, subCategories, price])

  const stateOptions = useMemo(
    () => [
      { value: ALL, label: 'All India' },
      ...states
        .filter(({ id, status }) => status === 'active' || id === price?.stateId)
        .map(({ id, name }) => ({ value: id, label: name })),
    ],
    [states, price],
  )

  const cityOptions = useMemo(
    () => [
      { value: ALL, label: values.stateId ? 'All cities in the state' : 'All cities' },
      ...cities
        .filter(({ id, stateId, status }) => stateId === values.stateId && (status === 'active' || id === price?.cityId))
        .map(({ id, name }) => ({ value: id, label: name })),
    ],
    [cities, values.stateId, price],
  )

  const changeState = (stateId: string) => {
    setField('stateId', stateId)
    // The city belonged to the old state.
    setField('cityId', ALL)
  }

  const submit = async () => {
    if (saving) return
    const found = validate(values, today)
    setErrors(found)
    setFormError(null)
    if (hasErrors(found)) return
    const input: PriceInput = {
      ...values,
      price: Number(values.price),
      stateId: values.stateId || null,
      cityId: values.cityId || null,
    }
    setSaving(true)
    try {
      const saved = adding ? await createPrice(input) : await updatePrice(price.id, input)
      onSaved(saved, adding)
    } catch (error) {
      setFormError(errorMessage(error))
      setSaving(false)
    }
  }

  return (
    <AppDialog
      open={open}
      title={adding ? 'Add Price' : 'Edit Price'}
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
            {adding ? 'Add Price' : 'Save'}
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
          label="Sub category"
          required
          value={values.subCategoryId}
          options={subCategoryOptions}
          onChange={(subCategoryId) => setField('subCategoryId', subCategoryId)}
          error={Boolean(errors.subCategoryId)}
          helperText={errors.subCategoryId}
          disabled={saving}
        />
        <AppTextField
          label="Item name"
          required
          autoFocus
          value={values.itemName}
          onChange={(event) => setField('itemName', event.target.value)}
          error={Boolean(errors.itemName)}
          helperText={errors.itemName ?? 'What is priced, e.g. 24K Gold or Petrol.'}
          disabled={saving}
          slotProps={{ htmlInput: { maxLength: MAX_LENGTH.name } }}
        />
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <AppTextField
            label="Price"
            required
            value={values.price}
            onChange={(event) => setField('price', event.target.value)}
            error={Boolean(errors.price)}
            helperText={errors.price ?? 'In rupees, or points for an index.'}
            disabled={saving}
            slotProps={{ htmlInput: { inputMode: 'decimal' } }}
            startAdornment={values.unit.trim() && <InputAdornment position="start">₹</InputAdornment>}
          />
          <AppTextField
            label="Unit"
            value={values.unit}
            onChange={(event) => setField('unit', event.target.value)}
            error={Boolean(errors.unit)}
            helperText={errors.unit ?? 'Per what, e.g. g, L or Kg. Empty for an index.'}
            disabled={saving}
            slotProps={{ htmlInput: { maxLength: MAX_LENGTH.unit } }}
          />
        </Stack>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <AppSelect label="State" value={values.stateId} options={stateOptions} onChange={changeState} disabled={saving} />
          <AppSelect
            label="City"
            value={values.cityId}
            options={cityOptions}
            onChange={(cityId) => setField('cityId', cityId)}
            disabled={saving || !values.stateId}
          />
        </Stack>
        <AppTextField
          label="Date"
          type="date"
          required
          value={values.date}
          onChange={(event) => setField('date', event.target.value)}
          error={Boolean(errors.date)}
          helperText={errors.date ?? 'The day this price is for.'}
          disabled={saving}
          slotProps={{ inputLabel: { shrink: true }, htmlInput: { max: today } }}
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
