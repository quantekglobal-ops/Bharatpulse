import type { CentralGovtJobsRow } from '@/data/centralGovtJobs'
import { defineCategory } from '@/features/user/categories/defineCategory'
import { columns } from './columns'

export const centralGovtJobs = defineCategory<CentralGovtJobsRow>({
  slug: 'central-govt-jobs',
  columns,
  heading: (row) => ({ eyebrow: 'Central Government', title: row.examName }),
})
