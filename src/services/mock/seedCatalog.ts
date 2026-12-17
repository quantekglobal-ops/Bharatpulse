import type { Category } from '@/interfaces/category'
import type { SubCategory } from '@/interfaces/subCategory'

/** Sample categories and sub categories, taken from the main app's data. Used until the API exists. */
export const seedCategories: Category[] = [
  {
    id: 'fuel-prices',
    name: 'Fuel & Gas',
    slug: 'fuel-prices',
    icon: 'LocalGasStation',
    color: 'orange',
    hasSubCategories: true,
    showGraph: false,
    description: 'Petrol, Diesel, CNG, Auto LPG & LPG cylinder rates',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'chicken-meat',
    name: 'Chicken & Meat',
    slug: 'chicken-meat',
    icon: 'Drumstick',
    color: 'rose',
    hasSubCategories: true,
    showGraph: false,
    description: 'Broiler Chicken, Mutton & Fish rates',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'gold-silver',
    name: 'Gold & Silver',
    slug: 'gold-silver',
    icon: 'WorkspacePremium',
    color: 'amber',
    hasSubCategories: true,
    showGraph: false,
    description: '24K, 22K, 18K Gold, Silver & Platinum',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'grocery',
    name: 'Grocery',
    slug: 'grocery',
    icon: 'ShoppingBasket',
    color: 'green',
    hasSubCategories: true,
    showGraph: false,
    description: 'Rice averages, Milk & NECC Egg prices',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'vegetable-prices',
    name: 'Vegetables',
    slug: 'vegetable-prices',
    icon: 'Grass',
    color: 'teal',
    hasSubCategories: true,
    showGraph: false,
    description: 'Onion, Potato, Tomato, Beans & Gourd',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'property-prices',
    name: 'Property',
    slug: 'property-prices',
    icon: 'HomeWork',
    color: 'indigo',
    hasSubCategories: true,
    showGraph: false,
    description: '',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'stock-market',
    name: 'Stock Market',
    slug: 'stock-market',
    icon: 'TrendingUp',
    color: 'indigo',
    hasSubCategories: true,
    showGraph: false,
    description: 'Sensex, Nifty 50, Forex & Brent Crude',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'vehicle-prices',
    name: 'Vehicles',
    slug: 'vehicle-prices',
    icon: 'Commute',
    color: 'violet',
    hasSubCategories: true,
    showGraph: false,
    description: 'Bikes, Scooters, Electric EVs & Cruisers',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'electronics-prices',
    name: 'Electronics',
    slug: 'electronics-prices',
    icon: 'Devices',
    color: 'violet',
    hasSubCategories: true,
    showGraph: false,
    description: '',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'panchangam',
    name: 'Panchangam',
    slug: 'panchangam',
    icon: 'WbSunny',
    color: 'amber',
    hasSubCategories: false,
    showGraph: false,
    description: 'Tithi, Nakshatram, Amritakalam & Rahu',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'loans-forex',
    name: 'Loans & Forex',
    slug: 'loans-forex',
    icon: 'AccountBalance',
    color: 'indigo',
    hasSubCategories: true,
    showGraph: false,
    description: 'Home, Personal & Vehicle Loan rates by bank, and currency conversion',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    slug: 'entertainment',
    icon: 'Movie',
    color: 'violet',
    hasSubCategories: true,
    showGraph: false,
    description: 'OTT & Movie Reviews',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'sports',
    name: 'Sports',
    slug: 'sports',
    icon: 'SportsCricket',
    color: 'green',
    hasSubCategories: true,
    showGraph: false,
    description: 'Cricket, Volleyball & Football',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'events',
    name: 'Events',
    slug: 'events',
    icon: 'Celebration',
    color: 'rose',
    hasSubCategories: true,
    showGraph: false,
    description: 'Comedy Shows, Movie Pre-Release & Success Meets',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'govt-jobs',
    name: 'Central & State Govt Jobs',
    slug: 'govt-jobs',
    icon: 'AssuredWorkload',
    color: 'orange',
    hasSubCategories: true,
    showGraph: false,
    description: 'UPSC, SSC & State PSC notifications, last dates to apply & exam dates',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'govt-schemes',
    name: 'Central & State Govt Schemes',
    slug: 'govt-schemes',
    icon: 'VolunteerActivism',
    color: 'green',
    hasSubCategories: true,
    showGraph: false,
    description: 'Benefits, who can apply & where to apply',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'emi-calculator',
    name: 'EMI Calculator',
    slug: 'emi-calculator',
    icon: 'Calculate',
    color: 'cyan',
    hasSubCategories: false,
    showGraph: false,
    description: 'Monthly instalment, interest and total payable on a loan',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'gst-calculator',
    name: 'GST Calculator',
    slug: 'gst-calculator',
    icon: 'Percent',
    color: 'indigo',
    hasSubCategories: false,
    showGraph: false,
    description: 'Add GST to a price, or take it out',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  }
]

export const seedSubCategories: SubCategory[] = [
  {
    id: 'fuel-prices-petrol',
    categoryId: 'fuel-prices',
    name: 'Petrol',
    slug: 'fuel-prices-petrol',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'fuel-prices-diesel',
    categoryId: 'fuel-prices',
    name: 'Diesel',
    slug: 'fuel-prices-diesel',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'fuel-prices-cng',
    categoryId: 'fuel-prices',
    name: 'CNG',
    slug: 'fuel-prices-cng',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'fuel-prices-auto-lpg',
    categoryId: 'fuel-prices',
    name: 'Auto LPG',
    slug: 'fuel-prices-auto-lpg',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'fuel-prices-lpg-domestic',
    categoryId: 'fuel-prices',
    name: 'Domestic LPG',
    slug: 'fuel-prices-lpg-domestic',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'fuel-prices-lpg-commercial',
    categoryId: 'fuel-prices',
    name: 'Commercial LPG',
    slug: 'fuel-prices-lpg-commercial',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'chicken-meat-chicken',
    categoryId: 'chicken-meat',
    name: 'Chicken',
    slug: 'chicken-meat-chicken',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'chicken-meat-mutton',
    categoryId: 'chicken-meat',
    name: 'Mutton',
    slug: 'chicken-meat-mutton',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'chicken-meat-fish',
    categoryId: 'chicken-meat',
    name: 'Fish',
    slug: 'chicken-meat-fish',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'gold-silver-gold',
    categoryId: 'gold-silver',
    name: 'Gold',
    slug: 'gold-silver-gold',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'gold-silver-silver',
    categoryId: 'gold-silver',
    name: 'Silver',
    slug: 'gold-silver-silver',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'gold-silver-platinum',
    categoryId: 'gold-silver',
    name: 'Platinum',
    slug: 'gold-silver-platinum',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'grocery-rice',
    categoryId: 'grocery',
    name: 'Rice',
    slug: 'grocery-rice',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'grocery-dal',
    categoryId: 'grocery',
    name: 'Dal',
    slug: 'grocery-dal',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'grocery-sugar',
    categoryId: 'grocery',
    name: 'Sugar',
    slug: 'grocery-sugar',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'grocery-milk',
    categoryId: 'grocery',
    name: 'Milk',
    slug: 'grocery-milk',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'grocery-eggs',
    categoryId: 'grocery',
    name: 'Eggs',
    slug: 'grocery-eggs',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'grocery-dairy',
    categoryId: 'grocery',
    name: 'Dairy',
    slug: 'grocery-dairy',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'grocery-poultry',
    categoryId: 'grocery',
    name: 'Poultry',
    slug: 'grocery-poultry',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'vegetable-prices-tomato',
    categoryId: 'vegetable-prices',
    name: 'Tomato',
    slug: 'vegetable-prices-tomato',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'vegetable-prices-onion',
    categoryId: 'vegetable-prices',
    name: 'Onion',
    slug: 'vegetable-prices-onion',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'vegetable-prices-potato',
    categoryId: 'vegetable-prices',
    name: 'Potato',
    slug: 'vegetable-prices-potato',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'vegetable-prices-cauliflower',
    categoryId: 'vegetable-prices',
    name: 'Cauliflower',
    slug: 'vegetable-prices-cauliflower',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'vegetable-prices-beans',
    categoryId: 'vegetable-prices',
    name: 'Beans',
    slug: 'vegetable-prices-beans',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'vegetable-prices-bitter-gourd',
    categoryId: 'vegetable-prices',
    name: 'Bitter Gourd',
    slug: 'vegetable-prices-bitter-gourd',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'property-prices-land',
    categoryId: 'property-prices',
    name: 'Land',
    slug: 'property-prices-land',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'property-prices-flats',
    categoryId: 'property-prices',
    name: 'Flats',
    slug: 'property-prices-flats',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'property-prices-rent',
    categoryId: 'property-prices',
    name: 'Rent',
    slug: 'property-prices-rent',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'stock-market-nifty',
    categoryId: 'stock-market',
    name: 'Nifty',
    slug: 'stock-market-nifty',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'stock-market-sensex',
    categoryId: 'stock-market',
    name: 'Sensex',
    slug: 'stock-market-sensex',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'stock-market-midcap',
    categoryId: 'stock-market',
    name: 'MidCap',
    slug: 'stock-market-midcap',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'vehicle-prices-cars',
    categoryId: 'vehicle-prices',
    name: 'Cars',
    slug: 'vehicle-prices-cars',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'vehicle-prices-bikes',
    categoryId: 'vehicle-prices',
    name: 'Bikes',
    slug: 'vehicle-prices-bikes',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'vehicle-prices-ev',
    categoryId: 'vehicle-prices',
    name: 'EV',
    slug: 'vehicle-prices-ev',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'vehicle-prices-petrol',
    categoryId: 'vehicle-prices',
    name: 'Petrol',
    slug: 'vehicle-prices-petrol',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'vehicle-prices-electric-ev',
    categoryId: 'vehicle-prices',
    name: 'Electric (EV)',
    slug: 'vehicle-prices-electric-ev',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'electronics-prices-mobile',
    categoryId: 'electronics-prices',
    name: 'Mobile',
    slug: 'electronics-prices-mobile',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'electronics-prices-laptop',
    categoryId: 'electronics-prices',
    name: 'Laptop',
    slug: 'electronics-prices-laptop',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'electronics-prices-tv',
    categoryId: 'electronics-prices',
    name: 'TV',
    slug: 'electronics-prices-tv',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'loans-forex-public',
    categoryId: 'loans-forex',
    name: 'Public Banks',
    slug: 'loans-forex-public',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'loans-forex-private',
    categoryId: 'loans-forex',
    name: 'Private Banks',
    slug: 'loans-forex-private',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'loans-forex-conversion',
    categoryId: 'loans-forex',
    name: 'Conversion',
    slug: 'loans-forex-conversion',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'entertainment-ott',
    categoryId: 'entertainment',
    name: 'OTT',
    slug: 'entertainment-ott',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'entertainment-movie-reviews',
    categoryId: 'entertainment',
    name: 'Movie Reviews',
    slug: 'entertainment-movie-reviews',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'sports-cricket',
    categoryId: 'sports',
    name: 'Cricket',
    slug: 'sports-cricket',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'sports-volleyball',
    categoryId: 'sports',
    name: 'Volleyball',
    slug: 'sports-volleyball',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'sports-football',
    categoryId: 'sports',
    name: 'Football',
    slug: 'sports-football',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'events-comedy-show',
    categoryId: 'events',
    name: 'Comedy Show',
    slug: 'events-comedy-show',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'events-movie-pre-release',
    categoryId: 'events',
    name: 'Movie Pre-Release',
    slug: 'events-movie-pre-release',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'events-success-meet',
    categoryId: 'events',
    name: 'Success Meet',
    slug: 'events-success-meet',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'govt-jobs-central',
    categoryId: 'govt-jobs',
    name: 'Central Govt Jobs',
    slug: 'govt-jobs-central',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'govt-jobs-state',
    categoryId: 'govt-jobs',
    name: 'State Govt Jobs',
    slug: 'govt-jobs-state',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'govt-schemes-central',
    categoryId: 'govt-schemes',
    name: 'Central Govt Schemes',
    slug: 'govt-schemes-central',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'govt-schemes-state',
    categoryId: 'govt-schemes',
    name: 'State Govt Schemes',
    slug: 'govt-schemes-state',
    status: 'active',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-01T09:00:00.000Z'
  }
]
