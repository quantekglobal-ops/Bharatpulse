/** Inactive records are kept, but hidden from the app. */
export type RecordStatus = 'active' | 'inactive'

export const recordStatusLabels: Record<RecordStatus, string> = {
  active: 'Active',
  inactive: 'Inactive',
}
