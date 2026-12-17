export type GovtSchemesRow = {
  id: string
  /** `Central` or `State`, the sub category filter. */
  level: string
  /** Central Government, or the state's name. */
  government: string
  schemeName: string
  benefit: string
  eligibility: string
  applyAt: string
}

/**
 * Sample entries, summarised from the schemes' public descriptions. Amounts and rules change: check the official
 * portal before relying on them, and replace these with the API's records when it exists.
 */
export const govtSchemesRows: GovtSchemesRow[] = [
  { id: 'scheme-pm-kisan', level: 'Central', government: 'Central Government', schemeName: 'PM-KISAN', benefit: '₹6,000 a year, in three instalments', eligibility: 'Farmer families that own cultivable land', applyAt: 'pmkisan.gov.in or a Common Service Centre' },
  { id: 'scheme-ab-pmjay', level: 'Central', government: 'Central Government', schemeName: 'Ayushman Bharat PM-JAY', benefit: 'Health cover of up to ₹5 lakh a family a year', eligibility: 'Listed low-income families, and everyone aged 70 or more', applyAt: 'beneficiary.nha.gov.in or an empanelled hospital' },
  { id: 'scheme-pmay-u', level: 'Central', government: 'Central Government', schemeName: 'PM Awas Yojana (Urban) 2.0', benefit: 'Help to build, buy or rent a house in a town or city', eligibility: 'Families with no pucca house anywhere in India, within the income limits', applyAt: 'pmay-urban.gov.in' },
  { id: 'scheme-pmuy', level: 'Central', government: 'Central Government', schemeName: 'PM Ujjwala Yojana', benefit: 'A free LPG connection, with a subsidy on refills', eligibility: 'Adult women of poor households without an LPG connection', applyAt: 'pmuy.gov.in or an LPG distributor' },
  { id: 'scheme-ssy', level: 'Central', government: 'Central Government', schemeName: 'Sukanya Samriddhi Yojana', benefit: 'A tax-free savings account for a girl child, at a set interest rate', eligibility: 'Girls under 10, opened by a parent or guardian', applyAt: 'A post office or authorised bank' },
  { id: 'scheme-apy', level: 'Central', government: 'Central Government', schemeName: 'Atal Pension Yojana', benefit: 'A pension of ₹1,000 – ₹5,000 a month from age 60', eligibility: 'Savings account holders aged 18 – 40 who do not pay income tax', applyAt: 'Your bank or post office' },
  { id: 'scheme-ap-talliki-vandanam', level: 'State', government: 'Andhra Pradesh', schemeName: 'Talliki Vandanam', benefit: 'A yearly amount for each school-going child', eligibility: 'Mothers or guardians of children in Classes 1 – 12', applyAt: 'Village or ward secretariat' },
  { id: 'scheme-tn-magalir-urimai', level: 'State', government: 'Tamil Nadu', schemeName: 'Kalaignar Magalir Urimai Thogai', benefit: '₹1,000 a month for the woman head of the family', eligibility: 'Women heads of families within the income and land limits', applyAt: 'kmut.tn.gov.in or a ration shop camp' },
  { id: 'scheme-ka-gruha-lakshmi', level: 'State', government: 'Karnataka', schemeName: 'Gruha Lakshmi', benefit: '₹2,000 a month for the woman head of the family', eligibility: 'Women heads of APL, BPL and Antyodaya ration card families', applyAt: 'Seva Sindhu portal or Grama One centre' },
  { id: 'scheme-mh-ladki-bahin', level: 'State', government: 'Maharashtra', schemeName: 'Mukhyamantri Majhi Ladki Bahin', benefit: '₹1,500 a month', eligibility: 'Women aged 21 – 65 from families within the income limit', applyAt: 'ladakibahin.maharashtra.gov.in or the Nari Shakti Doot app' },
  { id: 'scheme-mp-ladli-behna', level: 'State', government: 'Madhya Pradesh', schemeName: 'Ladli Behna', benefit: 'A monthly amount paid to the woman’s bank account', eligibility: 'Married women aged 21 – 60 living in the state, within the income limit', applyAt: 'cmladlibahna.mp.gov.in or a gram panchayat camp' },
]
