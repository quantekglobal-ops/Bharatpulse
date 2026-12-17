export type GovtJobsRow = {
  id: string
  /** `Central` or `State`, the sub category filter. */
  level: string
  /** Central Government, or the state's name. */
  government: string
  examName: string
  notificationDate: string
  lastDate: string
  examDate: string
}

/**
 * From education and job news sites, which sometimes disagree; check upsc.gov.in, ssc.gov.in or the state
 * commission's own site before relying on a date. Blank: not announced, or not found.
 */
export const govtJobsRows: GovtJobsRow[] = [
  { id: 'central-jobs-nda-1-2027', level: 'Central', government: 'Central Government', examName: 'UPSC NDA & NA (I) 2027', notificationDate: '02 Dec 2026', lastDate: '22 Dec 2026', examDate: '11 Apr 2027' },
  { id: 'central-jobs-cds-1-2027', level: 'Central', government: 'Central Government', examName: 'UPSC CDS (I) 2027', notificationDate: '02 Dec 2026', lastDate: '22 Dec 2026', examDate: '11 Apr 2027' },
  { id: 'central-jobs-epfo-apfc-2026', level: 'Central', government: 'Central Government', examName: 'UPSC EPFO APFC 2026', notificationDate: '19 Aug 2026', lastDate: '14 Sep 2026', examDate: '20 Dec 2026' },
  { id: 'central-jobs-chsl-2026', level: 'Central', government: 'Central Government', examName: 'SSC CHSL 2026 (Tier 1)', notificationDate: '07 Sep 2026', lastDate: '07 Oct 2026', examDate: '03 – 31 Dec 2026' },
  { id: 'central-jobs-nda-cds-2-2027', level: 'Central', government: 'Central Government', examName: 'UPSC NDA & NA (II) and CDS (II) 2027', notificationDate: '12 May 2027 (expected)', lastDate: '', examDate: '19 Sep 2027 (expected)' },
  { id: 'state-jobs-tnpsc-cts-2026', level: 'State', government: 'Tamil Nadu', examName: 'TNPSC Combined Technical Services 2026 (1,166 posts)', notificationDate: '', lastDate: '06 Jan 2027', examDate: '' },
  { id: 'state-jobs-kpsc-193-220-2026', level: 'State', government: 'Kerala', examName: 'Kerala PSC Category 193 – 220/2026', notificationDate: '', lastDate: '30 Dec 2026', examDate: '' },
  { id: 'state-jobs-mpsc-steno-2026', level: 'State', government: 'Maharashtra', examName: 'MPSC Stenographer Grade III (18 posts)', notificationDate: '26 Nov 2026', lastDate: '26 Dec 2026', examDate: '' },
  { id: 'state-jobs-appsc-group-2-2026', level: 'State', government: 'Andhra Pradesh', examName: 'APPSC Group 2 (720 posts)', notificationDate: '10 Nov 2026', lastDate: '11 Dec 2026 (reported extended to 21 Dec 2026)', examDate: '21 Feb 2027' },
  { id: 'state-jobs-kpsc-175-192-2026', level: 'State', government: 'Kerala', examName: 'Kerala PSC Category 175 – 192/2026', notificationDate: '16 Nov 2026', lastDate: '16 Dec 2026', examDate: '' },
  { id: 'state-jobs-appsc-group-1-2026', level: 'State', government: 'Andhra Pradesh', examName: 'APPSC Group 1 (166 posts)', notificationDate: '', lastDate: '09 Nov 2026', examDate: '24 Jan 2027 (Prelims)' },
]
