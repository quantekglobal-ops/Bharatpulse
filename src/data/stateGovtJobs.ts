export type StateGovtJobsRow = {
  id: string
  state: string
  examName: string
  notificationDate: string
  lastDate: string
  examDate: string
}

/**
 * From job news sites, which sometimes disagree; check the state commission's own site before relying on a date.
 * Blank: not announced, or not found.
 */
export const stateGovtJobsRows: StateGovtJobsRow[] = [
  { id: 'state-jobs-tnpsc-cts-2026', state: 'Tamil Nadu', examName: 'TNPSC Combined Technical Services 2026 (1,166 posts)', notificationDate: '', lastDate: '06 Jan 2027', examDate: '' },
  { id: 'state-jobs-kpsc-193-220-2026', state: 'Kerala', examName: 'Kerala PSC Category 193 – 220/2026', notificationDate: '', lastDate: '30 Dec 2026', examDate: '' },
  { id: 'state-jobs-mpsc-steno-2026', state: 'Maharashtra', examName: 'MPSC Stenographer Grade III (18 posts)', notificationDate: '26 Nov 2026', lastDate: '26 Dec 2026', examDate: '' },
  { id: 'state-jobs-appsc-group-2-2026', state: 'Andhra Pradesh', examName: 'APPSC Group 2 (720 posts)', notificationDate: '10 Nov 2026', lastDate: '11 Dec 2026 (reported extended to 21 Dec 2026)', examDate: '21 Feb 2027' },
  { id: 'state-jobs-kpsc-175-192-2026', state: 'Kerala', examName: 'Kerala PSC Category 175 – 192/2026', notificationDate: '16 Nov 2026', lastDate: '16 Dec 2026', examDate: '' },
  { id: 'state-jobs-appsc-group-1-2026', state: 'Andhra Pradesh', examName: 'APPSC Group 1 (166 posts)', notificationDate: '', lastDate: '09 Nov 2026', examDate: '24 Jan 2027 (Prelims)' },
]
