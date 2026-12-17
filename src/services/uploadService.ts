import { USE_MOCK_API } from '@/constants/app'
import { AD_IMAGE_TYPES, MAX_AD_IMAGE_BYTES } from '@/constants/validation'
import { ApiError, apiClient } from './apiClient'
import { mockDelay } from './mock/mockCollection'

/** A message if the file cannot be an uploaded picture, or undefined. The API checks the file again. */
export function checkImage(file: File): string | undefined {
  if (!(AD_IMAGE_TYPES as readonly string[]).includes(file.type)) return 'Choose a PNG, JPEG, WebP or GIF picture.'
  if (file.size > MAX_AD_IMAGE_BYTES) {
    return `This picture is ${(file.size / 1024 / 1024).toFixed(1)} MB. Keep it under ${MAX_AD_IMAGE_BYTES / 1024 / 1024} MB.`
  }
  return undefined
}

const readAsDataUrl = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new ApiError('The picture could not be read. Try another file.'))
    reader.readAsDataURL(file)
  })

/**
 * Uploads a picture to an endpoint and gives its address, to save with the record. The API stores the file and
 * answers `{ path }`. Without an API the picture is kept in the browser with the sample data.
 */
export async function uploadImage(endpoint: string, file: File): Promise<string> {
  const problem = checkImage(file)
  if (problem) throw new ApiError(problem, 400)
  if (USE_MOCK_API) {
    await mockDelay()
    return readAsDataUrl(file)
  }
  const form = new FormData()
  form.append('file', file)
  const { data } = await apiClient.post<{ path: string }>(endpoint, form)
  return data.path
}

/**
 * The address to show an uploaded picture from. Uploads come back as full addresses (or, without an API, as data:
 * addresses); sample pictures are files in public/.
 */
export const imageSrc = (image: string) =>
  /^(https?:|data:|\/)/.test(image) ? image : `${import.meta.env.BASE_URL}${image}`
