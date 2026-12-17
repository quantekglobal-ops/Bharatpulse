import { USE_MOCK_CORE } from '@/constants/app'
import { DEFAULT_CATEGORY_COLOR, DEFAULT_CATEGORY_ICON } from '@/constants/categoryIcons'
import type { Category, CategoryInput } from '@/interfaces/category'
import type { RecordStatus } from '@/interfaces/common'
import { ApiError, apiGetAll, apiPatch, apiPost, apiPut, toApiStatus, toRecordStatus } from './apiClient'
import type { ApiStatus } from './apiClient'
import { createMockCollection } from './mock/mockCollection'
import { seedCategories } from './mock/seedCatalog'

const ENDPOINT = '/categories'

/** A category as the REST API gives it. */
interface ApiCategory {
  id: number
  name: string
  slug: string
  icon: string
  color: string
  has_subcategories: boolean
  show_graph: boolean
  description: string
  status: ApiStatus
  created_at: string
  updated_at: string
}

const fromApi = (category: ApiCategory): Category => ({
  id: String(category.id),
  name: category.name,
  slug: category.slug,
  icon: category.icon,
  color: category.color,
  hasSubCategories: category.has_subcategories,
  showGraph: category.show_graph,
  description: category.description,
  status: toRecordStatus(category.status),
  createdAt: category.created_at,
  updatedAt: category.updated_at,
})

const toApi = (input: CategoryInput) => ({
  name: input.name,
  slug: input.slug,
  icon: input.icon,
  color: input.color,
  has_subcategories: input.hasSubCategories,
  show_graph: input.showGraph,
  description: input.description,
  status: toApiStatus(input.status),
})

const mock = createMockCollection<Category>('bharatpulse_admin_categories_v2', seedCategories)

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase()

/** The API checks this too; the sample data needs it here. */
function assertUnique(input: CategoryInput, exceptId?: string) {
  const others = mock.all().filter(({ id }) => id !== exceptId)
  if (others.some(({ name }) => same(name, input.name))) {
    throw new ApiError(`A category named "${input.name.trim()}" already exists.`, 409)
  }
  if (others.some(({ slug }) => same(slug, input.slug))) {
    throw new ApiError(`The slug "${input.slug}" is already used by another category.`, 409)
  }
}

const clean = (input: CategoryInput): CategoryInput => ({
  ...input,
  name: input.name.trim(),
  slug: input.slug.trim(),
  icon: input.icon.trim(),
  description: input.description.trim(),
})

/**
 * Categories saved in the browser before `hasSubCategories`, `showGraph`, `icon` or `color` existed take the sample
 * data's values, or Yes, no graph and the default icon and colour if they are new.
 * A `type` left from an earlier version is dropped.
 */
function withDefaults(stored: Category): Category {
  const category: Category & { type?: unknown } = { ...stored }
  delete category.type
  const seed = seedCategories.find(({ id }) => id === category.id)
  return {
    ...category,
    hasSubCategories:
      typeof category.hasSubCategories === 'boolean' ? category.hasSubCategories : (seed?.hasSubCategories ?? true),
    showGraph: typeof category.showGraph === 'boolean' ? category.showGraph : (seed?.showGraph ?? false),
    icon: typeof category.icon === 'string' && category.icon ? category.icon : (seed?.icon ?? DEFAULT_CATEGORY_ICON),
    color: typeof category.color === 'string' && category.color ? category.color : (seed?.color ?? DEFAULT_CATEGORY_COLOR),
  }
}

export async function listCategories(signal?: AbortSignal): Promise<Category[]> {
  if (USE_MOCK_CORE) return (await mock.list()).map(withDefaults)
  return (await apiGetAll<ApiCategory>(ENDPOINT, undefined, signal)).map(fromApi)
}

export async function createCategory(input: CategoryInput): Promise<Category> {
  const body = clean(input)
  if (USE_MOCK_CORE) {
    assertUnique(body)
    const now = new Date().toISOString()
    return mock.insert({ ...body, id: crypto.randomUUID(), createdAt: now, updatedAt: now })
  }
  return fromApi(await apiPost<ApiCategory>(ENDPOINT, toApi(body)))
}

export async function updateCategory(id: string, input: CategoryInput): Promise<Category> {
  const body = clean(input)
  if (USE_MOCK_CORE) {
    assertUnique(body, id)
    return withDefaults(await mock.update(id, body))
  }
  return fromApi(await apiPut<ApiCategory>(`${ENDPOINT}/${id}`, toApi(body)))
}

export async function setCategoryStatus(id: string, status: RecordStatus): Promise<Category> {
  if (USE_MOCK_CORE) return withDefaults(await mock.update(id, { status }))
  return fromApi(await apiPatch<ApiCategory>(`${ENDPOINT}/${id}/status`, { status: toApiStatus(status) }))
}
