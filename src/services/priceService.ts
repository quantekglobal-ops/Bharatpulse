import { USE_MOCK_API } from '@/constants/app'
import type { RecordStatus } from '@/interfaces/common'
import type { PriceEntry, PriceInput } from '@/interfaces/price'
import { ApiError, apiClient } from './apiClient'
import { createMockCollection } from './mock/mockCollection'
import { seedPrices } from './mock/seedContent'

const ENDPOINT = '/admin/prices'

const mock = createMockCollection<PriceEntry>('bharatpulse_admin_prices', seedPrices)

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase()

/** One price per item, place and day. The API checks this too; the sample data needs it here. */
function assertUnique(input: PriceInput, exceptId?: string) {
  const clash = mock
    .all()
    .some(
      (entry) =>
        entry.id !== exceptId &&
        entry.subCategoryId === input.subCategoryId &&
        same(entry.itemName, input.itemName) &&
        entry.stateId === input.stateId &&
        entry.cityId === input.cityId &&
        entry.date === input.date,
    )
  if (clash) {
    throw new ApiError(`"${input.itemName}" already has a price for this place on ${input.date}. Edit that one instead.`, 409)
  }
}

const clean = (input: PriceInput): PriceInput => ({
  ...input,
  itemName: input.itemName.trim(),
  unit: input.unit.trim(),
  // A city only makes sense inside a state.
  cityId: input.stateId ? input.cityId : null,
})

export async function listPrices(signal?: AbortSignal): Promise<PriceEntry[]> {
  if (USE_MOCK_API) return mock.list()
  const { data } = await apiClient.get<PriceEntry[]>(ENDPOINT, { signal })
  return data
}

export async function createPrice(input: PriceInput): Promise<PriceEntry> {
  const body = clean(input)
  if (USE_MOCK_API) {
    assertUnique(body)
    const now = new Date().toISOString()
    return mock.insert({ ...body, id: crypto.randomUUID(), createdAt: now, updatedAt: now })
  }
  const { data } = await apiClient.post<PriceEntry>(ENDPOINT, body)
  return data
}

export async function updatePrice(id: string, input: PriceInput): Promise<PriceEntry> {
  const body = clean(input)
  if (USE_MOCK_API) {
    assertUnique(body, id)
    return mock.update(id, body)
  }
  const { data } = await apiClient.put<PriceEntry>(`${ENDPOINT}/${id}`, body)
  return data
}

export async function setPriceStatus(id: string, status: RecordStatus): Promise<PriceEntry> {
  if (USE_MOCK_API) return mock.update(id, { status })
  const { data } = await apiClient.patch<PriceEntry>(`${ENDPOINT}/${id}/status`, { status })
  return data
}
