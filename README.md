# infonow

Mobile-first React app for daily prices across Indian states and cities: fuel, meat, gold,
groceries, LPG, vegetables, property, stocks, vehicles and electronics. English, plus Telugu, Hindi,
Tamil, Kannada and Malayalam translated live by Google.

```bash
npm install
npm run dev      # start the dev server (says so if it is already running)
npm run build    # type check + production build
npm run lint
```

## Sample data

The app runs on sample data until `VITE_API_BASE_URL` is set (copy `.env.example` to `.env`).
Set `VITE_CONTACT_EMAIL` there too: until it is set, Contact us cannot send messages.
Other cities, past days and daily changes are **generated** in `src/services/mock/`. They are not real prices.

An API must provide `GET /app-data`, `/rates/quotes`, `/rates/state`, `/rates/history` and `/market-rows`.
The parameters and response types are in `src/services/` and `src/interfaces/rates.ts`.

## Deploying

Upload everything inside `dist/`, including the hidden `.htaccess`, to the folder the app is served from.
`PRODUCTION_BASE` in `vite.config.ts` and `RewriteBase` in `public/.htaccess` must both name that folder: `/` for
the root of a domain or subdomain, `/dailyrates/` for a folder.

## App data (JSON)

`public/data/app-data.json` holds five lists, shown in file order. Edit it and reload the page; after a
build, edit `dist/data/app-data.json` the same way, no rebuild needed. With an API, `GET /app-data`
returns the same shape. All fields are described in `src/interfaces/appData.ts`.

| List | Links to | Notes |
| --- | --- | --- |
| `categories` | – | `liveData` and `prices` say which screens a category has; `null` means none |
| `subCategories` | `categoryId` | `items` are the priced items, `liveFilter` is the Live Data filter chip |
| `states` | – | A state needs at least one city to be shown |
| `cities` | `stateId` | The first city of a state is its reference city |
| `ads` | `categoryId` or `url` | Image and sponsored ads; see below |

- Ids must be unique. They appear in URLs and saved settings, so avoid changing them.
- `icon` is a name from `src/constants/categoryIcons.ts`, `color` one from `src/theme/tones.ts`.
- A new item needs `samplePrice` while the app runs on sample data.
- News of Entertainment, Sports and Events is in `public/data/news.json` (fields: `src/types/news.ts`). Edit it the
  same way. `topic` must equal the `liveFilter` of a sub category. With an API it is part of `/market-rows`.
- A new category works on the price screens straight away. Live Data also needs a record layout in
  `src/features/user/categories/`.
- New names need no translation; Google translates them like the rest of the page.

### Ads

Each ad has a `type` and the `positions` it runs in, so one ad can appear on several screens:

- `image`: a banner picture (`image`, optional `mobileImage`, `alt`). Image positions slide their banners one at a
  time.
- `sponsored`: a text card (`badge`, `title`, `subtitle`). Sponsored positions scroll their cards in the
  Partner Offers & Alerts strip.

The positions and the kind each shows are in `src/constants/adPositions.ts`; a position whose kind differs from the
ad's is skipped. An ad opens `categoryId`, or else `url` in a new tab. `startDate` and `endDate` (YYYY-MM-DD,
both optional) limit the days it runs. A position with no ads takes no space.

## Screens

| Path | Screen |
| --- | --- |
| `/` | Home |
| `/states?category=…` | State Wise Prices |
| `/states/:state/:category` | One item in every city of a state |
| `/cities` | City Wise Prices |
| `/cities/:city/:category` | Every item of a category in one city |
| `/trends/:category` | Price chart and details |
| `/search`, `/search/:category` | Search All (Live Data): daily categories, offers and detailed records |
| `/feed`, `/feed/:category` | Old addresses; redirect to `/search` |
| `/favourites` | Favourites |
| `/saved` | Old address; redirects to `/favourites` |
| `/settings` | Settings: language, location, text size, theme, scrolling, clearing favourites |
| `/disclaimer` | Disclaimer |
| `/privacy-policy` | Privacy Policy. Keep it in step with what the app stores and sends. |
| `/contact-us` | Contact us: a form that opens the visitor's email app, addressed to `VITE_CONTACT_EMAIL` |
| `/calculator?type=…` | GST, EMI and unit conversion calculators |

## Where things live

- `src/theme/` – every style of the app. `palettes.ts` holds the colours of each theme the user can choose (Classic
  Blue, Midnight, Twilight Gradient, Frosted Glass; add an entry to add a theme), `tokens.ts` the values all themes share (fonts, text
  sizes, radii, sizes), `theme.ts` builds an MUI theme for each palette, and `styles/` holds each component's styles. Components pass
  those to `sx` (`sx={styles.title}`) and contain no style values, colours or CSS of their own
- `src/components/common/` – reusable `App*` components; `components/layout/` – `SiteHeader` (the one header of
  every screen), the page title strip and navigation
- `src/layouts/`, `src/pages/`, `src/routes/` – page frames, screens and URLs
- `src/features/rates/` – price screens; `src/features/user/` – live feeds, search and saved items
- `src/features/calculator/` – calculators; the formulas are in `calculations.ts`, the units in `units.ts`
- `src/services/` – Axios client and data services, called through TanStack Query hooks
- `src/store/` – Redux Toolkit: language, location, date, saved items, notifications. Preferences, including the
  chosen state and city, are saved in localStorage (`daily_rates_preferences`) and read from there at start-up
- `src/utils/startLocation.ts` – on the first visit to the home page, before the app starts, asks the browser for
  the position (up to 8 seconds) and saves the nearest listed city, or the first city if it cannot. It runs once; the
  city then stays until the visitor changes it. The position is used on the device only
- `public/data/app-data.json` – categories, sub categories, states, cities and ads; `src/constants/` reads it
- `src/services/googleTranslate.ts` – translates the whole page with Google's website translator. The app is written
  in English and has no language files; `src/constants/languages.ts` lists the languages in the menu.
  `src/utils/translatedText.ts` keeps React's updates working on a translated page
- `design/reference.html` – the original design

## Reusable rate components

Pages read the chosen place with `useCurrentPlace()` and pass `state` and `city` down as props. The components
never read the place themselves, so they can show any state or city. Without `city` they show the state average.

| Level | Component | Place props |
| --- | --- | --- |
| Place | `PlacePriceFeed`, `LocationSelects` | `state`, `city?` |
| Category | `CategoryPrices`, `CategorySummaryCard`, `RateSummaryCard` | `state`, `city?` |
| Category | `CategoryTiles`, `FeedSectionHeader` | – |
| Sub category | `SubCategoryPrices`, `SubCategoryTabs`, `PriceTable` | – (they receive prices) |
| Live record | `RecordCard` | – |

Project rules are in `CLAUDE.md`.
