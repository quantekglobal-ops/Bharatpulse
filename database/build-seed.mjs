// Builds database/seed.sql from the main app's sample data (../frontend), for the tbl_ tables in schema.sql.
// Run from the backend folder:  node --experimental-strip-types database/build-seed.mjs
// Then load it:                  mysql -u root infonewdb < database/seed.sql
//
// The tables number their rows themselves, so the SQL finds each category, state, city and sub category by its slug.
// A row that is already there (same slug, or for a price the same item, place and day) is left as it is, so the
// SQL is safe to run again.

import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const frontend = join(here, '..', '..', 'frontend')
const load = (file) => import(pathToFileURL(join(frontend, 'src', 'data', file)).href)
const json = (file) => JSON.parse(readFileSync(join(frontend, 'public', 'data', file), 'utf8'))

const appData = json('app-data.json')
const newsData = json('news.json')
const { fuelGasRows } = await load('fuelGas.ts')
const { chickenMeatRows } = await load('chickenMeat.ts')
const { goldSilverRows } = await load('goldSilver.ts')
const { groceryRiceRows } = await load('groceryRice.ts')
const { vegetablePricesRows } = await load('vegetablePrices.ts')
const { stockMarketRows } = await load('stockMarket.ts')
const { vehiclePricesRows } = await load('vehiclePrices.ts')
const { loansForexRows } = await load('loansForex.ts')
const { exchangeRates, EXCHANGE_RATES_DATE } = await load('exchangeRates.ts')
const { adPositions } = await import(pathToFileURL(join(frontend, 'src', 'constants', 'adPositions.ts')).href)

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

const sql = (value) => {
  if (value === null || value === undefined) return 'NULL'
  if (typeof value === 'number') return String(value)
  if (typeof value === 'boolean') return value ? '1' : '0'
  return `'${String(value).replace(/\\/g, '\\\\').replace(/'/g, "''")}'`
}

/** Adds one row unless `exists` (a condition on the table) finds it there already. Values are SQL expressions. */
const insertUnless = (table, values, exists) => {
  const columns = Object.keys(values)
  return (
    `INSERT INTO ${table} (${columns.join(', ')})\n` +
    `  SELECT ${columns.map((column) => values[column]).join(', ')} FROM DUAL\n` +
    `  WHERE NOT EXISTS (SELECT 1 FROM ${table} WHERE ${exists});\n`
  )
}

/** The row number of a slug, e.g. a category's catId. Null slugs mean All India or the whole state: 0. */
const idOf = (table, idColumn, slugColumn, slug) =>
  slug === null ? '0' : `(SELECT ${idColumn} FROM ${table} WHERE ${slugColumn} = ${sql(slug)} LIMIT 1)`
const catIdOf = (slug) => idOf('tbl_categories', 'catId', 'cat_slug', slug)
const subcatIdOf = (slug) => idOf('tbl_subcategories', 'subcat_id', 'subcat_slug', slug)
const stateIdOf = (slug) => idOf('tbl_states', 'stateId', 'state_slug', slug)
const cityIdOf = (slug) => idOf('tbl_cities', 'cityId', 'city_slug', slug)
const yesNo = (value) => sql(value ? 'Y' : 'N')
const ACTIVE = '1'

// ---------------------------------------------------------------- Catalogue

const subsOf = (categoryId) => appData.subCategories.filter((sub) => sub.categoryId === categoryId)

const categories = appData.categories.map((category) => ({
  id: category.id,
  name: category.name,
  slug: category.id,
  icon: category.icon,
  color: category.color,
  has_sub_categories: subsOf(category.id).length > 0,
  show_graph: false,
  description: category.liveData?.subtitle ?? '',
  status: 'active',
}))

const subCategories = appData.subCategories.map((sub) => ({
  id: sub.id,
  category_id: sub.categoryId,
  name: sub.name,
  slug: sub.id,
  status: 'active',
}))

/** The sub category of a category whose filter value is `filter`, e.g. Gold in gold-silver. */
const subByFilter = (categoryId, filter) => {
  const sub = subsOf(categoryId).find((candidate) => candidate.liveFilter === filter)
  if (!sub) throw new Error(`No sub category of ${categoryId} for "${filter}"`)
  return sub
}

// ---------------------------------------------------------------- States and cities

const states = appData.states.map((state) => ({ id: state.id, name: state.name, slug: state.id, status: 'active' }))
const cities = appData.cities.map((city) => ({
  id: city.id,
  state_id: city.stateId,
  name: city.name,
  slug: city.id,
  latitude: city.latitude ?? null,
  longitude: city.longitude ?? null,
  status: 'active',
}))
const addedStates = []
const addedCities = []

/** The state's id, adding a state the price data names but the app's state list does not have. */
const stateId = (name) => {
  const found = states.find((state) => state.name.toLowerCase() === name.toLowerCase())
  if (found) return found.id
  const id = slugify(name)
  states.push({ id, name, slug: id, status: 'active' })
  addedStates.push(name)
  return id
}

/** The city's id in its state, adding a city the price data names but the app's city list does not have. */
const cityId = (stateName, name) => {
  const state = stateId(stateName)
  const found = cities.find((city) => city.state_id === state && city.name.toLowerCase() === name.toLowerCase())
  if (found) return found.id
  let id = slugify(name)
  if (cities.some((city) => city.id === id)) id = `${id}-${state}`
  cities.push({ id, state_id: state, name, slug: id, latitude: null, longitude: null, status: 'active' })
  addedCities.push(`${name} (${stateName})`)
  return id
}

/** Where a price holds. "X / State Avg" and "X (State Avg)" are prices for the whole state. */
const place = (stateName, cityName) => {
  if (!stateName || /all-india/i.test(stateName)) return { state_id: null, city_id: null }
  if (!cityName || /state avg/i.test(cityName)) return { state_id: stateId(stateName), city_id: null }
  return { state_id: stateId(stateName), city_id: cityId(stateName, cityName) }
}

// ---------------------------------------------------------------- Prices

const prices = []
const skipped = []
const amount = (text) => Number(String(text).replace(/[^0-9.]/g, ''))

const addPrice = ({ id, sub, item, unit, price, where, date }) => {
  if (!Number.isFinite(price) || price <= 0) return
  prices.push({
    id,
    sub_category_id: sub.id,
    item_name: item,
    unit,
    price,
    state_id: where.state_id,
    city_id: where.city_id,
    price_date: date,
    status: 'active',
  })
}

/** Rows with one column per sub category, e.g. petrol, diesel. */
const addColumnRows = (rows, categoryId, whereOf) => {
  for (const row of rows) {
    for (const sub of subsOf(categoryId)) {
      if (!sub.liveFilter || row[sub.liveFilter] === undefined || row[sub.liveFilter] === '') continue
      const [item] = sub.items
      addPrice({
        id: `${row.id}-${slugify(sub.liveFilter)}`,
        sub,
        item: item.name,
        unit: item.unit,
        price: amount(row[sub.liveFilter]),
        where: whereOf(row),
        date: row.date,
      })
    }
  }
}

addColumnRows(fuelGasRows, 'fuel-prices', (row) => place(row.state, row.city))
addColumnRows(vegetablePricesRows, 'vegetable-prices', (row) => place(row.state, null))

for (const row of chickenMeatRows) {
  addPrice({
    id: row.id,
    sub: subByFilter('chicken-meat', row.item),
    item: row.cut,
    unit: row.unit,
    price: amount(row.rate),
    where: place(row.state, row.city),
    date: row.date,
  })
}

for (const row of goldSilverRows) {
  addPrice({
    id: row.id,
    sub: subByFilter('gold-silver', row.metal),
    item: `${row.purity}, ${row.benchmark}`,
    unit: row.unit,
    price: amount(row.rate),
    where: place(null, null),
    date: row.date,
  })
}

for (const row of groceryRiceRows) {
  // "Karnataka (State Avg)", "Hyderabad (Telangana)" or "All-India Mandi Avg".
  const match = row.location.match(/^(.+?) \((.+)\)$/)
  const where = !match
    ? place(null, null)
    : /state avg/i.test(match[2])
      ? place(match[1], null)
      : place(match[2], match[1])
  addPrice({
    id: row.id,
    sub: subByFilter('grocery', row.category),
    item: row.commodity,
    unit: row.unit,
    price: amount(row.rate),
    where,
    date: row.date,
  })
}

for (const row of vehiclePricesRows) {
  addPrice({
    id: row.id,
    sub: subByFilter('vehicle-prices', row.fuelType),
    item: row.model,
    unit: 'Ex-showroom',
    price: amount(row.price),
    where: place(null, null),
    date: row.date,
  })
}

// The stock market's sub categories have no filter value, so match the index by name.
const stockSubs = { 'S&P BSE Sensex': 'stock-market-sensex', 'Nifty 50': 'stock-market-nifty', 'Nifty MidCap 100': 'stock-market-midcap' }
for (const row of stockMarketRows) {
  const subId = stockSubs[row.indicator]
  if (!subId) {
    skipped.push(`${row.indicator} (no matching Stock Market sub category)`)
    continue
  }
  addPrice({
    id: row.id,
    sub: appData.subCategories.find((sub) => sub.id === subId),
    item: row.indicator,
    unit: '',
    price: amount(row.close),
    where: place(null, null),
    date: row.date,
  })
}

const loanKinds = { homeLoan: 'Home Loan', personalLoan: 'Personal Loan', vehicleLoan: 'Vehicle Loan' }
for (const row of loansForexRows) {
  for (const [key, label] of Object.entries(loanKinds)) {
    addPrice({
      id: `${row.id}-${slugify(key)}`,
      sub: subByFilter('loans-forex', row.bankType),
      item: `${row.bank}: ${label}`,
      unit: '% p.a. from',
      price: amount(row[key]),
      where: place(null, null),
      date: row.date,
    })
  }
}

for (const rate of exchangeRates) {
  if (rate.code === 'INR') continue
  addPrice({
    id: `fx-${rate.code.toLowerCase()}`,
    sub: subByFilter('loans-forex', 'Conversion'),
    item: `${rate.name} (${rate.code})`,
    unit: `1 ${rate.code}`,
    price: rate.inr,
    where: place(null, null),
    date: EXCHANGE_RATES_DATE,
  })
}

// ---------------------------------------------------------------- News

const months = { Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06', Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12' }
const isoDay = (text) => {
  const [day, month, year] = text.split(' ')
  return `${year}-${months[month]}-${day.padStart(2, '0')}`
}

const news = Object.entries(newsData).flatMap(([categoryId, stories]) =>
  stories.map((story) => ({
    id: story.id,
    category_id: categoryId,
    sub_category_id: subByFilter(categoryId, story.topic).id,
    headline: story.headline,
    summary: story.details,
    source: story.source,
    source_url: '',
    published_on: isoDay(story.date),
    status: 'active',
  })),
)

// ---------------------------------------------------------------- Ads

const positions = Object.entries(adPositions).map(([key, position]) => ({
  id: key,
  key,
  name: position.label,
  // The part of the label before the colon, e.g. "Home".
  screen: position.label.split(':')[0],
  type: position.type,
  wide: Boolean(position.wide),
}))

const ads = appData.ads.map((ad, index) => ({
  ...ad,
  // The main app's order is the display order.
  sortOrder: (index + 1) * 10,
  // An image ad's list name: its picture's description, up to the first colon.
  title: ad.type === 'sponsored' ? ad.title : ad.alt.split(':')[0],
}))

/** The row number of an ad, found by its title and kind. */
const adIdOf = (ad) =>
  `(SELECT ad_id FROM tbl_ads WHERE ad_title = ${sql(ad.title)} AND ad_type = ${sql(ad.type)} LIMIT 1)`

// ---------------------------------------------------------------- Checks and output

// The tables' column sizes.
const limits = [
  [categories, { name: 50, slug: 50, icon: 50, color: 10 }],
  [subCategories, { name: 50, slug: 50 }],
  [states, { name: 50, slug: 50 }],
  [cities, { name: 50, slug: 50 }],
  [prices, { item_name: 100, unit: 20 }],
  [news, { headline: 255, source: 255, source_url: 255 }],
  [positions, { key: 50, name: 100, screen: 50 }],
  [ads, { title: 150, badge: 40, subtitle: 200, image: 255, mobileImage: 255, alt: 255, url: 500 }],
]
for (const [rows, columns] of limits) {
  for (const row of rows) {
    for (const [column, max] of Object.entries(columns)) {
      if (row[column] !== undefined && String(row[column]).length > max) throw new Error(`${row.id}: ${column} is over ${max} characters`)
    }
  }
}

const statements = [
  '-- Categories',
  ...categories.map((row) =>
    insertUnless(
      'tbl_categories',
      {
        cat_name: sql(row.name),
        cat_slug: sql(row.slug),
        cat_icon: sql(row.icon),
        cat_color: sql(row.color),
        is_subcategory: yesNo(row.has_sub_categories),
        is_graph: yesNo(row.show_graph),
        description: sql(row.description),
        cat_status: ACTIVE,
      },
      `cat_slug = ${sql(row.slug)}`,
    ),
  ),
  '-- Sub categories',
  ...subCategories.map((row) =>
    insertUnless(
      'tbl_subcategories',
      { catId: catIdOf(row.category_id), subcat_name: sql(row.name), subcat_slug: sql(row.slug), subcat_status: ACTIVE },
      `subcat_slug = ${sql(row.slug)}`,
    ),
  ),
  '-- States',
  ...states.map((row) =>
    insertUnless(
      'tbl_states',
      { stateName: sql(row.name), state_slug: sql(row.slug), state_status: ACTIVE },
      `state_slug = ${sql(row.slug)}`,
    ),
  ),
  '-- Cities',
  ...cities.map((row) =>
    insertUnless(
      'tbl_cities',
      { stateId: stateIdOf(row.state_id), city_name: sql(row.name), city_slug: sql(row.slug), city_status: ACTIVE },
      `city_slug = ${sql(row.slug)}`,
    ),
  ),
  '-- Prices. stateId 0: across India; cityId 0: across the state.',
  ...prices.map((row) => {
    const values = {
      subcat_id: subcatIdOf(row.sub_category_id),
      item_name: sql(row.item_name),
      unit: sql(row.unit),
      stateId: stateIdOf(row.state_id),
      cityId: cityIdOf(row.city_id),
      item_price: sql(row.price),
      price_date: sql(row.price_date),
      item_status: sql('active'),
    }
    const same = ['subcat_id', 'item_name', 'stateId', 'cityId', 'price_date'].map((column) => `${column} = ${values[column]}`)
    return insertUnless('tbl_prices', values, same.join(' AND '))
  }),
  '-- News',
  ...news.map((row) =>
    insertUnless(
      'tbl_news',
      {
        catId: catIdOf(row.category_id),
        subcat_id: row.sub_category_id ? subcatIdOf(row.sub_category_id) : '0',
        headline: sql(row.headline),
        summary: sql(row.summary),
        source: sql(row.source),
        source_url: sql(row.source_url),
        published_on: sql(row.published_on),
        news_status: sql('active'),
      },
      `headline = ${sql(row.headline)} AND published_on = ${sql(row.published_on)}`,
    ),
  ),
  '-- Ad positions: the places on the main app\'s screens that show ads.',
  ...positions.map((row) =>
    insertUnless(
      'tbl_ad_positions',
      {
        position_key: sql(row.key),
        position_name: sql(row.name),
        screen_name: sql(row.screen),
        ad_type: sql(row.type),
        is_wide: yesNo(row.wide),
        position_status: ACTIVE,
      },
      `position_key = ${sql(row.key)}`,
    ),
  ),
  '-- Ads. Image paths are files of the main app\'s public folder until uploads replace them.',
  ...ads.map((ad) =>
    insertUnless(
      'tbl_ads',
      {
        ad_type: sql(ad.type),
        ad_title: sql(ad.title),
        ad_badge: sql(ad.type === 'sponsored' ? ad.badge : null),
        ad_subtitle: sql(ad.type === 'sponsored' ? ad.subtitle : null),
        image_path: sql(ad.type === 'image' ? ad.image : null),
        mobile_image_path: sql(ad.type === 'image' ? (ad.mobileImage ?? null) : null),
        alt_text: sql(ad.type === 'image' ? ad.alt : null),
        catId: ad.categoryId ? catIdOf(ad.categoryId) : 'NULL',
        link_url: sql(ad.url ?? null),
        start_date: sql(ad.startDate ?? null),
        end_date: sql(ad.endDate ?? null),
        sort_order: sql(ad.sortOrder),
        ad_status: ACTIVE,
      },
      `ad_title = ${sql(ad.title)} AND ad_type = ${sql(ad.type)}`,
    ),
  ),
  '-- Where each ad runs.',
  ...ads.flatMap((ad) =>
    ad.positions.map((key) => {
      const positionId = idOf('tbl_ad_positions', 'position_id', 'position_key', key)
      return insertUnless(
        'tbl_ad_placements',
        { ad_id: adIdOf(ad), position_id: positionId, ad_type: sql(ad.type) },
        `ad_id = ${adIdOf(ad)} AND position_id = ${positionId}`,
      )
    }),
  ),
]

const out = `-- Sample data from the main app (frontend), built by database/build-seed.mjs. Do not edit by hand: change the
-- script or the main app's data and build it again.
-- Load with:  mysql -u root infonewdb < database/seed.sql
-- Rows already in the tables are left as they are.

SET NAMES utf8mb4;
START TRANSACTION;

${statements.join('\n')}
COMMIT;
`
writeFileSync(join(here, 'seed.sql'), out)
console.log(
  JSON.stringify(
    {
      categories: categories.length,
      subCategories: subCategories.length,
      states: states.length,
      cities: cities.length,
      prices: prices.length,
      news: news.length,
      adPositions: positions.length,
      ads: ads.length,
      adPlacements: ads.reduce((total, ad) => total + ad.positions.length, 0),
      addedStates,
      addedCities,
      skipped,
    },
    null,
    2,
  ),
)
