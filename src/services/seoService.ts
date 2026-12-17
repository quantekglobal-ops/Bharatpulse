import { USE_MOCK_API } from '@/constants/app'
import { seoPages } from '@/constants/seoPages'
import type { RecordStatus } from '@/interfaces/common'
import type { SeoMeta, SeoMetaInput } from '@/interfaces/seo'
import { ApiError, apiClient } from './apiClient'
import { createMockCollection } from './mock/mockCollection'
import { seedSeo } from './mock/seedSeo'

const ENDPOINT = '/admin/seo'

const mock = createMockCollection<SeoMeta>('bharatpulse_admin_seo', seedSeo)

/** One entry per page type. The API checks this too; the sample data needs it here. */
function assertUnique(input: SeoMetaInput, exceptId?: string) {
  const clash = mock.all().some((item) => item.id !== exceptId && item.page === input.page)
  if (clash) throw new ApiError(`${seoPages[input.page].label} already has meta data. Edit that one instead.`, 409)
}

const clean = (input: SeoMetaInput): SeoMetaInput => ({
  ...input,
  // Every entry covers every address of its page type.
  path: '',
  title: input.title.trim(),
  description: input.description.trim(),
  // "a, b ,,c" becomes "a, b, c".
  keywords: input.keywords
    .split(',')
    .map((keyword) => keyword.trim())
    .filter(Boolean)
    .join(', '),
  canonicalUrl: input.canonicalUrl.trim(),
})

export async function listSeo(signal?: AbortSignal): Promise<SeoMeta[]> {
  if (USE_MOCK_API) {
    mock.rewrite((items) => {
      // Entries for a single address, kept from before every entry covered a whole page type, are removed.
      const kept = items.filter(({ path }) => !path)
      // Sample entries for page types added since the browser saved its copy, e.g. a sub category in a state.
      const added = seedSeo.filter(({ page }) => !kept.some((item) => item.page === page))
      return kept.length === items.length && !added.length ? items : [...kept, ...added]
    })
    return mock.list()
  }
  const { data } = await apiClient.get<SeoMeta[]>(ENDPOINT, { signal })
  return data
}

export async function createSeo(input: SeoMetaInput): Promise<SeoMeta> {
  const body = clean(input)
  if (USE_MOCK_API) {
    assertUnique(body)
    const now = new Date().toISOString()
    return mock.insert({ ...body, id: crypto.randomUUID(), createdAt: now, updatedAt: now })
  }
  const { data } = await apiClient.post<SeoMeta>(ENDPOINT, body)
  return data
}

export async function updateSeo(id: string, input: SeoMetaInput): Promise<SeoMeta> {
  const body = clean(input)
  if (USE_MOCK_API) {
    assertUnique(body, id)
    return mock.update(id, body)
  }
  const { data } = await apiClient.put<SeoMeta>(`${ENDPOINT}/${id}`, body)
  return data
}

export async function setSeoStatus(id: string, status: RecordStatus): Promise<SeoMeta> {
  if (USE_MOCK_API) return mock.update(id, { status })
  const { data } = await apiClient.patch<SeoMeta>(`${ENDPOINT}/${id}/status`, { status })
  return data
}
