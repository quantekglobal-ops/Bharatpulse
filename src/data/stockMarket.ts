export type StockMarketRow = {
  id: string
  date: string
  exchange: string
  indicator: string
  close: string
  change: string
  changePercent: string
}

export const stockMarketRows: StockMarketRow[] = [
  { id: 'stock-market-1', date: '2026-12-09', exchange: 'BSE India', indicator: 'S&P BSE Sensex', close: '84512.45', change: '105.51', changePercent: '0.13%' },
  { id: 'stock-market-2', date: '2026-12-09', exchange: 'NSE India', indicator: 'Nifty 50', close: '25963.35', change: '28.0', changePercent: '0.11%' },
  { id: 'stock-market-3', date: '2026-12-09', exchange: 'NSE India', indicator: 'Nifty MidCap 100', close: '58420.1', change: '-76.05', changePercent: '-0.13%' },
  { id: 'stock-market-4', date: '2026-12-09', exchange: 'NSE India', indicator: 'Nifty SmallCap 100', close: '18945.6', change: '146.65', changePercent: '0.78%' },
  { id: 'stock-market-5', date: '2026-12-09', exchange: 'Forex / RBI', indicator: 'USD / INR Spot', close: '92.68', change: '-0.14', changePercent: '-0.15%' },
  { id: 'stock-market-6', date: '2026-12-09', exchange: 'Global Commodities', indicator: 'Brent Crude Oil ($/bbl)', close: '90.0', change: '0.45', changePercent: '0.50%' },
]
