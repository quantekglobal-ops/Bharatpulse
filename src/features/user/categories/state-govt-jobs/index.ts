import type { StateGovtJobsRow } from '@/data/stateGovtJobs'
import { defineCategory } from '@/features/user/categories/defineCategory'
import { columns } from './columns'

export const stateGovtJobs = defineCategory<StateGovtJobsRow>({
  slug: 'state-govt-jobs',
  columns,
  heading: (row) => ({ eyebrow: row.state, title: row.examName }),
})
