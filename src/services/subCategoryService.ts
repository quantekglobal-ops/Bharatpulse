import { USE_MOCK_CORE } from '@/constants/app'
import type { RecordStatus } from '@/interfaces/common'
import type { SubCategory, SubCategoryInput } from '@/interfaces/subCategory'
import { ApiError, apiGetAll, apiPatch, apiPost, apiPut, toApiStatus, toRecordStatus } from './apiClient'
import type { ApiStatus } from './apiClient'
import { createMockCollection } from './mock/mockCollection'
import { seedSubCategories } from './mock/seedCatalog'

const ENDPOINT = '/subcategories'

/** A sub category as the REST API gives it. */
interface ApiSubCategory {
  id: number
  category_id: number
  category_name: string
  name: string
  slug: string
  status: ApiStatus
  created_at: string
  updated_at: string
}

const fromApi = (sub: ApiSubCategory): SubCategory => ({
  id: String(sub.id),
  categoryId: String(sub.category_id),
  name: sub.name,
  slug: sub.slug,
  status: toRecordStatus(sub.status),
  createdAt: sub.created_at,
  updatedAt: sub.updated_at,
})

const toApi = ({ categoryId, name, slug, status }: SubCategoryInput) => ({
  category_id: Number(categoryId),
  name,
  slug,
  status: toApiStatus(status),
})

const mock = createMockCollection<SubCategory>('bharatpulse_admin_sub_categories_v2', seedSubCategories)

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase()

/** Names are unique within a category, slugs everywhere. The API checks this too; the sample data needs it here. */
function assertUnique(input: SubCategoryInput, exceptId?: string) {
  const others = mock.all().filter(({ id }) => id !== exceptId)
  if (others.some(({ categoryId, name }) => categoryId === input.categoryId && same(name, input.name))) {
    throw new ApiError(`This category already has a sub category named "${input.name.trim()}".`, 409)
  }
  if (others.some(({ slug }) => same(slug, input.slug))) {
    throw new ApiError(`The slug "${input.slug}" is already used by another sub category.`, 409)
  }
}

const clean = (input: SubCategoryInput): SubCategoryInput => ({
  ...input,
  name: input.name.trim(),
  slug: input.slug.trim(),
})

export async function listSubCategories(signal?: AbortSignal): Promise<SubCategory[]> {
  if (USE_MOCK_CORE) return mock.list()
  return (await apiGetAll<ApiSubCategory>(ENDPOINT, undefined, signal)).map(fromApi)
}

export async function createSubCategory(input: SubCategoryInput): Promise<SubCategory> {
  const body = clean(input)
  if (USE_MOCK_CORE) {
    assertUnique(body)
    const now = new Date().toISOString()
    return mock.insert({ ...body, id: crypto.randomUUID(), createdAt: now, updatedAt: now })
  }
  return fromApi(await apiPost<ApiSubCategory>(ENDPOINT, toApi(body)))
}

export async function updateSubCategory(id: string, input: SubCategoryInput): Promise<SubCategory> {
  const body = clean(input)
  if (USE_MOCK_CORE) {
    assertUnique(body, id)
    return mock.update(id, body)
  }
  return fromApi(await apiPut<ApiSubCategory>(`${ENDPOINT}/${id}`, toApi(body)))
}

export async function setSubCategoryStatus(id: string, status: RecordStatus): Promise<SubCategory> {
  if (USE_MOCK_CORE) return mock.update(id, { status })
  return fromApi(await apiPatch<ApiSubCategory>(`${ENDPOINT}/${id}/status`, { status: toApiStatus(status) }))
}
