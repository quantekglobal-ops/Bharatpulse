export type FuelGasRow = {
  id: string
  date: string
  state: string
  city: string
  petrol: string
  diesel: string
  cng: string
  autoLpg: string
  /** LPG cylinders. Empty where only the fuel prices are known, and the other way round. */
  domestic: string
  commercial: string
}

export const fuelGasRows: FuelGasRow[] = [
  { id: 'fuel-gas-1', date: '2026-12-09', state: 'Delhi', city: 'New Delhi', petrol: '102.12', diesel: '95.2', cng: '86.98', autoLpg: '64.8', domestic: '942.0', commercial: '2840.0' },
  { id: 'fuel-gas-2', date: '2026-12-09', state: 'Maharashtra', city: 'Mumbai', petrol: '111.21', diesel: '97.83', cng: '91.5', autoLpg: '65.38', domestic: '941.5', commercial: '2775.0' },
  { id: 'fuel-gas-3', date: '2026-12-09', state: 'Telangana', city: 'Hyderabad', petrol: '107.41', diesel: '95.65', cng: '93.0', autoLpg: '66.1', domestic: '994.0', commercial: '3094.0' },
  { id: 'fuel-gas-4', date: '2026-12-09', state: 'Karnataka', city: 'Bengaluru', petrol: '102.86', diesel: '88.94', cng: '89.5', autoLpg: '63.4', domestic: '944.5', commercial: '2926.5' },
  { id: 'fuel-gas-5', date: '2026-12-09', state: 'Tamil Nadu', city: 'Chennai', petrol: '100.75', diesel: '92.34', cng: '90.2', autoLpg: '58.78', domestic: '957.5', commercial: '3012.0' },
  { id: 'fuel-gas-6', date: '2026-12-09', state: 'West Bengal', city: 'Kolkata', petrol: '104.95', diesel: '91.76', cng: '88.4', autoLpg: '57.26', domestic: '968.0', commercial: '2983.0' },
  { id: 'fuel-gas-7', date: '2026-12-09', state: 'Gujarat', city: 'Ahmedabad', petrol: '94.44', diesel: '90.11', cng: '82.15', autoLpg: '61.5', domestic: '949.5', commercial: '2899.5' },
  { id: 'fuel-gas-8', date: '2026-12-09', state: 'Rajasthan', city: 'Jaipur', petrol: '104.88', diesel: '90.36', cng: '91.1', autoLpg: '63.9', domestic: '945.5', commercial: '2867.5' },
  { id: 'fuel-gas-9', date: '2026-12-09', state: 'Uttar Pradesh', city: 'Lucknow', petrol: '94.65', diesel: '87.76', cng: '89.25', autoLpg: '62.4', domestic: '979.5', commercial: '2962.0' },
  { id: 'fuel-gas-10', date: '2026-12-09', state: 'Bihar', city: 'Patna', petrol: '105.18', diesel: '92.04', cng: '90.8', autoLpg: '64.2', domestic: '1031.5', commercial: '3129.5' },
  { id: 'fuel-gas-11', date: '2026-12-09', state: 'Andhra Pradesh', city: 'Vijayawada / State Avg', petrol: '', diesel: '', cng: '', autoLpg: '', domestic: '966.5', commercial: '3031.0' },
  { id: 'fuel-gas-12', date: '2026-12-09', state: 'Kerala', city: 'Thiruvananthapuram', petrol: '', diesel: '', cng: '', autoLpg: '', domestic: '951.0', commercial: '2879.0' },
  { id: 'fuel-gas-13', date: '2026-12-09', state: 'Odisha', city: 'Bhubaneswar', petrol: '', diesel: '', cng: '', autoLpg: '', domestic: '968.0', commercial: '3017.0' },
  { id: 'fuel-gas-14', date: '2026-12-09', state: 'Punjab', city: 'Chandigarh / State Avg', petrol: '', diesel: '', cng: '', autoLpg: '', domestic: '983.0', commercial: '2948.5' },
  { id: 'fuel-gas-15', date: '2026-12-09', state: 'Haryana', city: 'Gurugram', petrol: '', diesel: '', cng: '', autoLpg: '', domestic: '950.5', commercial: '2858.0' },
  { id: 'fuel-gas-16', date: '2026-12-09', state: 'Madhya Pradesh', city: 'Bhopal / State Avg', petrol: '', diesel: '', cng: '', autoLpg: '', domestic: '947.5', commercial: '2845.0' },
  { id: 'fuel-gas-17', date: '2026-12-09', state: 'Assam', city: 'Guwahati / State Avg', petrol: '', diesel: '', cng: '', autoLpg: '', domestic: '991.0', commercial: '3075.5' },
]
