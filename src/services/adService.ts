import { USE_MOCK_API } from '@/constants/app'
import type { Ad, AdInput, AdSchedule } from '@/interfaces/ad'
import type { RecordStatus } from '@/interfaces/common'
import { apiClient } from './apiClient'
import { createMockCollection } from './mock/mockCollection'
import { seedAds } from './mock/seedAds'
import { imageSrc, uploadImage } from './uploadService'

const ENDPOINT = '/admin/ads'
const UPLOAD_ENDPOINT = '/admin/uploads/ads'

const mock = createMockCollection<Ad>('bharatpulse_admin_ads', seedAds)

/** Fields of the other kind of ad are emptied, so nothing stale is saved. */
const clean = (input: AdInput): AdInput => {
  const image = input.type === 'image'
  return {
    ...input,
    title: input.title.trim(),
    badge: image ? '' : input.badge.trim(),
    subtitle: image ? '' : input.subtitle.trim(),
    image: image ? input.image : '',
    mobileImage: image ? input.mobileImage : '',
    alt: image ? input.alt.trim() : '',
    url: input.categoryId ? '' : input.url.trim(),
    endDate: input.endDate || null,
  }
}

export async function listAds(signal?: AbortSignal): Promise<Ad[]> {
  if (USE_MOCK_API) return mock.list()
  const { data } = await apiClient.get<Ad[]>(ENDPOINT, { signal })
  return data
}

export async function createAd(input: AdInput): Promise<Ad> {
  const body = clean(input)
  if (USE_MOCK_API) {
    const now = new Date().toISOString()
    return mock.insert({ ...body, id: crypto.randomUUID(), clicks: 0, createdAt: now, updatedAt: now })
  }
  const { data } = await apiClient.post<Ad>(ENDPOINT, body)
  return data
}

export async function updateAd(id: string, input: AdInput): Promise<Ad> {
  const body = clean(input)
  if (USE_MOCK_API) return mock.update(id, body)
  const { data } = await apiClient.put<Ad>(`${ENDPOINT}/${id}`, body)
  return data
}

export async function setAdStatus(id: string, status: RecordStatus): Promise<Ad> {
  if (USE_MOCK_API) return mock.update(id, { status })
  const { data } = await apiClient.patch<Ad>(`${ENDPOINT}/${id}/status`, { status })
  return data
}

/** Uploads a banner and gives its address, to save with the ad. */
export const uploadAdImage = (file: File) => uploadImage(UPLOAD_ENDPOINT, file)

/** Where an ad stands on a day: not started, running, or past its end date. */
export function adSchedule({ startDate, endDate }: Pick<Ad, 'startDate' | 'endDate'>, today: string): AdSchedule {
  if (startDate > today) return 'scheduled'
  if (endDate && endDate < today) return 'ended'
  return 'running'
}

/** The address to show a banner from. */
export const adImageSrc = imageSrc
