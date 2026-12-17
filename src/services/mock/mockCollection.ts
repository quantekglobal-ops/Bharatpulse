import { ApiError } from '@/services/apiClient'

const DELAY_MS = 400

export const mockDelay = () => new Promise((resolve) => setTimeout(resolve, DELAY_MS))

/**
 * A list of sample records kept in the browser, so changes survive a reload. Stands in for the API until it exists.
 * Clear the key in the browser's storage to start again from the seed.
 */
export function createMockCollection<T extends { id: string; updatedAt: string }>(key: string, seed: T[]) {
  const read = (): T[] => {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(key) ?? 'null')
      if (Array.isArray(stored)) return stored as T[]
    } catch {
      // A damaged copy is replaced by the seed.
    }
    return [...seed]
  }

  const write = (items: T[]) => {
    try {
      localStorage.setItem(key, JSON.stringify(items))
    } catch {
      // The browser keeps a few MB per site; uploaded pictures fill it fastest.
      throw new ApiError('The browser has no room left for sample data. Remove some uploaded images, or clear its storage for this site.', 507)
    }
  }

  const find = (items: T[], id: string) => {
    const index = items.findIndex((item) => item.id === id)
    if (index === -1) throw new ApiError('This record no longer exists. Refresh the list.', 404)
    return index
  }

  return {
    async list(): Promise<T[]> {
      await mockDelay()
      return read()
    },
    /** Every record, at once: for checks such as unique names. */
    all: read,
    async insert(item: T): Promise<T> {
      await mockDelay()
      write([item, ...read()])
      return item
    },
    async update(id: string, patch: Partial<T>): Promise<T> {
      await mockDelay()
      const items = read()
      const index = find(items, id)
      const updated = { ...items[index], ...patch, id, updatedAt: new Date().toISOString() }
      items[index] = updated
      write(items)
      return updated
    },
    /**
     * Changes the stored records at once, e.g. to drop old ones or add new sample records. Safe to run twice, e.g. by
     * two loads at the same time, as long as `change` is. Writes only when `change` returns a new list.
     */
    rewrite(change: (items: T[]) => T[]) {
      const items = read()
      const changed = change(items)
      if (changed !== items) write(changed)
    },
    async remove(id: string): Promise<void> {
      await mockDelay()
      const items = read()
      items.splice(find(items, id), 1)
      write(items)
    },
  }
}
