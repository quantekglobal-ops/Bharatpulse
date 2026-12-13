interface Unit {
  id: string
  name: string
  /** Size in the group's base unit. */
  factor: number
  /** Added after multiplying by `factor`; only temperatures need it. */
  offset?: number
}

interface UnitGroup {
  id: string
  name: string
  /** The first two are selected when the group opens. */
  units: Unit[]
  allowsNegative?: boolean
}

export const unitGroups: UnitGroup[] = [
  {
    id: 'length',
    name: 'Length',
    units: [
      { id: 'km', name: 'Kilometre (km)', factor: 1000 },
      { id: 'mi', name: 'Mile (mi)', factor: 1609.344 },
      { id: 'm', name: 'Metre (m)', factor: 1 },
      { id: 'ft', name: 'Foot (ft)', factor: 0.3048 },
      { id: 'in', name: 'Inch (in)', factor: 0.0254 },
      { id: 'yd', name: 'Yard (yd)', factor: 0.9144 },
      { id: 'cm', name: 'Centimetre (cm)', factor: 0.01 },
      { id: 'mm', name: 'Millimetre (mm)', factor: 0.001 },
    ],
  },
  {
    id: 'weight',
    name: 'Weight',
    units: [
      { id: 'kg', name: 'Kilogram (kg)', factor: 1000 },
      { id: 'lb', name: 'Pound (lb)', factor: 453.59237 },
      { id: 'g', name: 'Gram (g)', factor: 1 },
      { id: 'tola', name: 'Tola', factor: 11.6638038 },
      { id: 'oz', name: 'Ounce (oz)', factor: 28.349523125 },
      { id: 'quintal', name: 'Quintal', factor: 100_000 },
      { id: 'tonne', name: 'Tonne (t)', factor: 1_000_000 },
    ],
  },
  {
    id: 'area',
    name: 'Area',
    units: [
      { id: 'acre', name: 'Acre', factor: 4046.8564224 },
      { id: 'sqyd', name: 'Square yard (gaj)', factor: 0.83612736 },
      { id: 'sqft', name: 'Square foot', factor: 0.09290304 },
      { id: 'sqm', name: 'Square metre', factor: 1 },
      // A guntha is 1/40 and a cent 1/100 of an acre.
      { id: 'guntha', name: 'Guntha', factor: 101.17141056 },
      { id: 'cent', name: 'Cent', factor: 40.468564224 },
      { id: 'hectare', name: 'Hectare', factor: 10_000 },
    ],
  },
  {
    id: 'volume',
    name: 'Volume',
    units: [
      { id: 'l', name: 'Litre (L)', factor: 1 },
      { id: 'ml', name: 'Millilitre (ml)', factor: 0.001 },
      { id: 'gal', name: 'US gallon', factor: 3.785411784 },
      { id: 'cuft', name: 'Cubic foot', factor: 28.316846592 },
      { id: 'cum', name: 'Cubic metre', factor: 1000 },
    ],
  },
  {
    id: 'temperature',
    name: 'Temperature',
    allowsNegative: true,
    units: [
      { id: 'c', name: 'Celsius (°C)', factor: 1 },
      { id: 'f', name: 'Fahrenheit (°F)', factor: 5 / 9, offset: -160 / 9 },
      { id: 'k', name: 'Kelvin (K)', factor: 1, offset: -273.15 },
    ],
  },
]

export const convert = (value: number, from: Unit, to: Unit) =>
  from === to ? value : (value * from.factor + (from.offset ?? 0) - (to.offset ?? 0)) / to.factor
