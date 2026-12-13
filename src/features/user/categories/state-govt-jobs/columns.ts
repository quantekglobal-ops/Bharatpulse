import type { StateGovtJobsRow } from '@/data/stateGovtJobs'
import type { Column } from '@/types/category'

export const columns: Column<StateGovtJobsRow>[] = [
  { key: 'state', label: 'State' },
  { key: 'examName', label: 'Exam Name' },
  { key: 'notificationDate', label: 'Notification Release Date', metric: 'Notification Release Date' },
  { key: 'lastDate', label: 'Last Date to Apply', metric: 'Last Date to Apply' },
  { key: 'examDate', label: 'Exam Date', metric: 'Exam Date' },
]
