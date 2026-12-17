import type { GovtJobsRow } from '@/data/govtJobs'
import type { Column } from '@/types/category'

export const columns: Column<GovtJobsRow>[] = [
  { key: 'government', label: 'Government' },
  { key: 'examName', label: 'Exam Name' },
  { key: 'notificationDate', label: 'Notification Release Date', metric: 'Notification Release Date' },
  { key: 'lastDate', label: 'Last Date to Apply', metric: 'Last Date to Apply' },
  { key: 'examDate', label: 'Exam Date', metric: 'Exam Date' },
]
