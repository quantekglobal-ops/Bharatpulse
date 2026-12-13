export type GoldSilverRow = {
  id: string
  date: string
  benchmark: string
  metal: string
  purity: string
  unit: string
  rate: string
}

export const goldSilverRows: GoldSilverRow[] = [
  { id: 'gold-silver-1', date: '2026-12-09', benchmark: 'All-India Retail (Bullions)', metal: 'Gold', purity: '24 Karat (999)', unit: '10 Grams', rate: '130490' },
  { id: 'gold-silver-2', date: '2026-12-09', benchmark: 'All-India Retail (Bullions)', metal: 'Gold', purity: '22 Karat (916)', unit: '10 Grams', rate: '119616' },
  { id: 'gold-silver-3', date: '2026-12-09', benchmark: 'All-India Retail (Bullions)', metal: 'Gold', purity: '18 Karat (750)', unit: '10 Grams', rate: '97868' },
  { id: 'gold-silver-4', date: '2026-12-09', benchmark: 'IBJA PM Closing (Excl. GST)', metal: 'Gold', purity: '999 Purity', unit: '10 Grams', rate: '128701' },
  { id: 'gold-silver-5', date: '2026-12-09', benchmark: 'IBJA PM Closing (Excl. GST)', metal: 'Gold', purity: '916 Purity (22K)', unit: '10 Grams', rate: '117890' },
  { id: 'gold-silver-6', date: '2026-12-09', benchmark: 'MCX Futures Benchmark', metal: 'Gold', purity: '999 Purity', unit: '10 Grams', rate: '130362' },
  { id: 'gold-silver-7', date: '2026-12-09', benchmark: 'All-India Retail (Bullions)', metal: 'Silver', purity: '999 Fine Silver', unit: '1 Kilogram', rate: '161230' },
  { id: 'gold-silver-8', date: '2026-12-09', benchmark: 'IBJA PM Closing (Excl. GST)', metal: 'Silver', purity: '999 Purity', unit: '1 Kilogram', rate: '155650' },
  { id: 'gold-silver-9', date: '2026-12-09', benchmark: 'MCX Futures Benchmark', metal: 'Silver', purity: '999 Purity', unit: '1 Kilogram', rate: '161434' },
  { id: 'gold-silver-10', date: '2026-12-09', benchmark: 'IBJA PM Closing (Excl. GST)', metal: 'Platinum', purity: '999 Purity', unit: '10 Grams', rate: '48050' },
]
