export type CentralGovtJobsRow = {
  id: string
  examName: string
  notificationDate: string
  lastDate: string
  examDate: string
}

/** From education news sites; check upsc.gov.in and ssc.gov.in before relying on a date. Blank: not announced. */
export const centralGovtJobsRows: CentralGovtJobsRow[] = [
  { id: 'central-jobs-nda-1-2027', examName: 'UPSC NDA & NA (I) 2027', notificationDate: '02 Dec 2026', lastDate: '22 Dec 2026', examDate: '11 Apr 2027' },
  { id: 'central-jobs-cds-1-2027', examName: 'UPSC CDS (I) 2027', notificationDate: '02 Dec 2026', lastDate: '22 Dec 2026', examDate: '11 Apr 2027' },
  { id: 'central-jobs-epfo-apfc-2026', examName: 'UPSC EPFO APFC 2026', notificationDate: '19 Aug 2026', lastDate: '14 Sep 2026', examDate: '20 Dec 2026' },
  { id: 'central-jobs-chsl-2026', examName: 'SSC CHSL 2026 (Tier 1)', notificationDate: '07 Sep 2026', lastDate: '07 Oct 2026', examDate: '03 – 31 Dec 2026' },
  { id: 'central-jobs-nda-cds-2-2027', examName: 'UPSC NDA & NA (II) and CDS (II) 2027', notificationDate: '12 May 2027 (expected)', lastDate: '', examDate: '19 Sep 2027 (expected)' },
]
