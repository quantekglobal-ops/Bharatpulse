import type { GovtJobsRow } from '@/data/govtJobs'
import { defineCategory } from '@/features/user/categories/defineCategory'
import { columns } from './columns'

export const govtJobs = defineCategory<GovtJobsRow>({
  slug: 'govt-jobs',
  columns,
  filter: { kind: 'row', key: 'level' },
  heading: (row) => ({ eyebrow: row.government, title: row.examName }),
})
