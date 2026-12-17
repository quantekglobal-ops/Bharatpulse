# infonow Admin

Admin panel for Bharat Pulse: React, TypeScript, Material UI and React Router, built with Vite. It follows the same
theme and component standards as the main app in `../frontend`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # type-checks, then builds into dist/
npm run lint
```

## Sign-in

Until the admin API exists, the panel runs in **demo mode** (no `VITE_API_BASE_URL`):

- Sign in with the email and password in `.env.local` (`VITE_DEMO_ADMIN_EMAIL`, `VITE_DEMO_ADMIN_PASSWORD`).
  Copy `.env.example` to `.env.local` if it is missing.
- The dashboard shows sample figures, marked "Sample data".
- Demo sign-in only works on the dev server. Production builds leave it out, so they need the API.

Demo sign-in only keeps people out of the screens. It is not security: real protection has to come from the API.

### Using the REST API

The FastAPI service in `../RestApis` serves sign-in, **Manage Users**, **Manage States**, **Manage Cities**,
**Category List** and **Sub Category List** (see its README to set it up, seed it and start it). In `.env.local`:

```
VITE_API_BASE_URL=http://127.0.0.1:8000/api/v1
VITE_MOCK_DATA=true
```

Restart `npm run dev` after changing `.env.local`.

- Those five screens always use the API once `VITE_API_BASE_URL` is set. `VITE_MOCK_DATA=true` keeps sample data on
  the screens the API does not serve yet (dashboard, prices, news, ads, SEO). Remove it once the API serves them.
- Every request goes through `src/services/apiClient.ts`, which sends `Authorization: Bearer <token>` and unwraps the
  API's `{ success, message, data, pagination }` answers. Each service maps the API's fields (`snake_case`, status
  `1`/`0`) to the panel's (`camelCase`, `'active'`/`'inactive'`).
- Signing in stores the token with its expiry in local storage; signing out forgets it. A `401` from the API (token
  expired or refused, or the account switched off) signs the admin out and the login screen says the session expired.
- Two roles, Super Admin and Admin, with the same rights: both can sign in and use every screen, including Manage
  Users. The role is chosen in the user form.
- Manage Users searches, filters and pages through the API. The other screens load every row (a page of 100 at a
  time) and search on screen.

### Connecting the rest of the API

The screens still on sample data expect these requests, under the same `VITE_API_BASE_URL`:

| Request | Body | Answer |
|---|---|---|
| `GET /admin/dashboard` | none | `{ stats, recentActivity, updatedAt }`, see `src/interfaces/dashboard.ts` |
| `GET /admin/prices` | none | `PriceEntry[]`, see `src/interfaces/price.ts` |
| `POST /admin/prices` | `{ subCategoryId, itemName, unit, price, stateId, cityId, date, status }` | the new `PriceEntry`. `stateId` and `cityId` are `null` for All India. |
| `PUT /admin/prices/:id` | `{ subCategoryId, itemName, unit, price, stateId, cityId, date, status }` | the saved `PriceEntry` |
| `PATCH /admin/prices/:id/status` | `{ status }` | the saved `PriceEntry` |
| `GET /admin/news` | none | `NewsArticle[]`, see `src/interfaces/news.ts` |
| `POST /admin/news` | `{ categoryId, subCategoryId, headline, summary, source, sourceUrl, publishedOn, status }` | the new `NewsArticle`. `subCategoryId` is `null` for the whole category. |
| `PUT /admin/news/:id` | `{ categoryId, subCategoryId, headline, summary, source, sourceUrl, publishedOn, status }` | the saved `NewsArticle` |
| `PATCH /admin/news/:id/status` | `{ status }` | the saved `NewsArticle` |
| `GET /admin/ads` | none | `Ad[]`, see `src/interfaces/ad.ts`, each with its `clicks` (from `vw_ad_click_totals`) |
| `POST /admin/ads` | `{ type, title, badge, subtitle, image, mobileImage, alt, categoryId, url, positions, startDate, endDate, status }` | the new `Ad`. `categoryId` is `null` for a web page, `endDate` `null` for no end. |
| `PUT /admin/ads/:id` | as `POST` | the saved `Ad` |
| `PATCH /admin/ads/:id/status` | `{ status }` | the saved `Ad` |
| `POST /admin/uploads/ads` | form data, `file`: PNG, JPEG, WebP or GIF up to 1 MB | `{ path }`: the banner's full address. Check the file's real type, not only its name. |
| `GET /admin/seo` | none | `SeoMeta[]`, see `src/interfaces/seo.ts` (table `tbl_seo_meta`) |
| `POST /admin/seo` | `{ page, path, title, description, keywords, canonicalUrl, ogImage, index, follow, status }` | the new `SeoMeta`. `path` is always `''`: an entry covers every address of its page type. 409 if the page type already has an entry. |
| `PUT /admin/seo/:id` | as `POST` | the saved `SeoMeta` |
| `PATCH /admin/seo/:id/status` | `{ status }` | the saved `SeoMeta` |
| `POST /admin/uploads/seo` | form data, `file`: as for ads | `{ path }`: the share picture's full address |

For a page, the main app takes the active row of its page type (one per page type) and fills the
placeholders (`{site}`, `{date}`, `{state}`, `{city}`, `{category}`, `{subcategory}`) with the page's names.
`/states/{state}/{category}/{subcategory}` is the state page with one sub category chosen, where `{subcategory}` is
the sub category's slug without its category's (`petrol` for `fuel-prices-petrol`). `/trends` and `/trends/{category}` are separate page types.

The main app reports taps with `POST /ads/:id/click` (no sign-in) and a plain-text body `{"position":"home-banner"}`: add a
row to `tbl_ad_clicks`.

Error answers carry `{ message }`, which the panel shows as it is, e.g. for a `409` when a name is already taken.

In demo mode, users, categories, sub categories, states, cities, prices and news are sample data saved in the browser (local storage keys
`bharatpulse_admin_users`, `bharatpulse_admin_categories_v2`, `bharatpulse_admin_sub_categories_v2`, `bharatpulse_admin_states`, `bharatpulse_admin_cities`, `bharatpulse_admin_prices`, `bharatpulse_admin_news`). Delete those keys to
start again from the sample data.


## Where things are

- `src/pages`: `LoginPage`, `DashboardPage`
- `src/layouts/AdminLayout.tsx`: top bar, side menu (add screens to `navItems`) and sign-out
- `src/routes`: routes, and the guards that send signed-out visitors to the login screen
- `src/features/auth`: sign-in state (`AuthProvider`) and the login form
- `src/features/dashboard`: stat cards, recent activity and the data hook
- `src/services`: Axios client, auth and dashboard requests, session storage
- `src/components/common`: reusable `App*` components
- `src/theme`: theme, tokens and component styles
