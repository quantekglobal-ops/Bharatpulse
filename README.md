# BharatPulse REST API

FastAPI service for the infonow Admin Panel (`../backend`): sign-in with JWT tokens, and users, states, cities,
categories and sub categories. It uses the Admin Panel's MySQL/MariaDB database (`infonewdb`) and its existing
tables.

## Folder structure

```
RestApis/
├── app/
│   ├── main.py                 # App setup, CORS, error handlers, routers under /api/v1
│   ├── cli.py                  # python -m app.cli create-admin
│   ├── core/
│   │   ├── config.py           # Settings from .env (DB, JWT_SECRET, JWT_EXPIRE_MINUTES, CORS)
│   │   ├── database.py         # Engine, session, get_db
│   │   ├── security.py         # Password hashing, JWT, get_current_user / require_admin
│   │   ├── errors.py           # {"success": false, "message": ...} for every error
│   │   └── login_throttle.py   # Locks an email after repeated wrong passwords
│   ├── models/                 # One file per table: user, state, city, category, subcategory
│   ├── schemas/                # Request and response models; common.py has the response envelope
│   ├── services/               # The logic: checks, duplicates, saving
│   └── routers/                # auth, users, states, cities, categories, subcategories
├── tests/                      # pytest, against the database, rolled back after each test
├── seed.py                     # Sample data, safe to run again
├── BharatPulse.postman_collection.json
├── requirements.txt
└── .env.example
```

## Set up and run (Windows, from this folder)

```powershell
# 1. Virtual environment and packages
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt

# 2. Settings: copy the example, then set DB_* and JWT_SECRET in .env
copy .env.example .env
python -c "import secrets; print(secrets.token_urlsafe(48))"   # paste the output as JWT_SECRET

# 3. Database changes the API needs (once; safe to run again). WAMP's MySQL client:
Get-Content ..\backend\database\migrations\007-api-constraints.sql | C:\wamp\mysql\bin\mysql.exe -u root infonewdb

# 4. Sample data (safe to run again: existing records are skipped)
python seed.py

# 5. Start the API
uvicorn app.main:app --reload --port 8000
```

- Swagger: <http://127.0.0.1:8000/docs>. Run **POST /api/v1/auth/login**, copy `data.access_token`, press
  **Authorize** and paste it.
- Tests: `python -m pytest -q` (needs the database running; each test is rolled back).
- Postman: import `BharatPulse.postman_collection.json` and run **Auth > Login** first: it saves the token in the
  collection variable `token`, which every other request sends.

### Sample sign-ins (from seed.py)

| Email | Password | Status |
|---|---|---|
| admin@bharatpulse.com | Admin@123 | active |
| rahul@bharatpulse.com | Rahul@123 | active |
| priya@bharatpulse.com | Priya@123 | active |
| inactive@bharatpulse.com | Test@123 | inactive (cannot sign in) |

admin@ is a Super Admin, the others Admins. seed.py only adds the accounts that are missing.

These are for a development database only. Change them, or create your own admin with
`python -m app.cli create-admin --name "Your Name" --email you@example.com --mobile 9848012345`, before the database
is used for anything real.

## Installed Python packages

Python 3.13.14, virtual environment `myenv` (`myenv\Scripts\python.exe -m pip list`, 17 December 2026).

Packages listed in `requirements.txt`:

| Package | Version | Used for |
|---|---|---|
| fastapi | 0.168.1 | The web framework |
| uvicorn | 0.58.0 | The server that runs the API |
| SQLAlchemy | 2.1.10 | Database models and queries |
| PyMySQL | 1.2.4 | MySQL/MariaDB driver |
| pydantic-settings | 2.16.4 | Settings from `.env` |
| email-validator | 2.4.0 | Checks email addresses |
| passlib | 1.9.6 | Password hashing |
| bcrypt | 5.1.0 | The hashing algorithm passlib uses |
| PyJWT | 2.15.1 | Sign-in tokens (JWT) |

Installed with them:

| Package | Version | Package | Version |
|---|---|---|---|
| annotated-doc | 0.0.7 | pydantic | 2.14.4 |
| annotated-types | 0.8.0 | pydantic_core | 2.50.5 |
| anyio | 4.16.0 | python-dotenv | 1.2.4 |
| click | 8.5.1 | python-multipart | 0.0.35 |
| dnspython | 2.9.2 | starlette | 1.10.0 |
| h11 | 0.16.0 | typing_extensions | 4.16.0 |
| idna | 3.22 | typing-inspection | 0.4.5 |
| opentelemetry-api | 1.46.1 | pip | 26.1.2 |

Not installed in `myenv` yet, although `requirements.txt` lists them: **httpx** and **pytest** (needed for the
tests), and the `uvicorn[standard]` extras (httptools, watchfiles, websockets and others). Run
`pip install -r requirements.txt` with `myenv` active to add them.

## Security

- Every endpoint except `POST /api/v1/auth/login` needs `Authorization: Bearer <token>`.
- The token is a JWT signed with `JWT_SECRET`, valid for `JWT_EXPIRE_MINUTES` (default 480 = 8 hours).
- Each request also checks the user in the database: a user who was switched off or deleted, or whose password
  changed, gets `401` at once, even with a token that has not expired yet.
- Missing, invalid or expired token: `401 {"success": false, "message": "..."}`.
- Two roles with the same rights: **Super Admin** (`superadmin`) and **Admin** (`admin`). Both can use every
  endpoint, including `/users`. Any other role is refused (`422` when saving a user, `403` on a request). See
  migrations 009 and 010 in `../backend/database/migrations`.
- Passwords are hashed with bcrypt (passlib) and never returned. Five wrong passwords for one email lock it for 15
  minutes (`429`).
- Errors never include stack traces; unexpected ones are logged and answer `500` with a plain message.

## Responses

```json
{ "success": true, "message": "States.", "data": [ ... ], "pagination": { "page": 1, "limit": 20, "total": 18 } }
{ "success": false, "message": "A state named \"Kerala\" already exists." }
```

`pagination` is only on lists. Validation errors (`422`) also list each problem under `errors`.

Status codes: `200`, `201` created, `400` (e.g. a `state_id` that does not exist), `401`, `403`, `404`, `405` (no
delete for states, cities, categories, sub categories), `409` duplicate, `422` validation, `429` too many sign-ins.

## Endpoints (all under `/api/v1`)

Lists take `page` (from 1), `limit` (1 to 100, default 20), `search` and `status` (`1` active, `0` inactive).

| Method and path | Who | Body / filters | Notes |
|---|---|---|---|
| `POST /auth/login` | public | `{email, password}` | `data`: `{access_token, token_type, expires_in, user}`. Inactive users: `403`. |
| `GET /auth/me` | Super Admin, Admin | | The signed-in user |
| `GET /users` | Super Admin, Admin | `search` (name, email, mobile), `status` | Newest first |
| `GET /users/{id}` | Super Admin, Admin | | |
| `POST /users` | Super Admin, Admin | `{name, email, mobile, status, password}` (`role`: `superadmin` or `admin`; left out, `admin`) | `mobile`: 10 digits. `password`: 8+ characters. |
| `PUT /users/{id}` | Super Admin, Admin | as POST, `password` optional | Leave `password` out to keep it |
| `PATCH /users/{id}/status` | Super Admin, Admin | `{status: 0 \| 1}` | Cannot switch off yourself |
| `DELETE /users/{id}` | Super Admin, Admin | | Cannot delete yourself |
| `GET /states` | Super Admin, Admin | `search`, `status` | A to Z |
| `GET /states/active` | Super Admin, Admin | | `[{id, name}]` for dropdowns |
| `GET /states/{id}` | Super Admin, Admin | | |
| `POST /states` | Super Admin, Admin | `{name, slug?, status}` | `slug` is made from the name if left out |
| `PUT /states/{id}` | Super Admin, Admin | as POST | |
| `PATCH /states/{id}/status` | Super Admin, Admin | `{status}` | |
| `GET /cities` | Super Admin, Admin | `state_id`, `search`, `status` | Each with `state_name` |
| `GET /cities/{id}` | Super Admin, Admin | | |
| `POST /cities` | Super Admin, Admin | `{state_id, name, slug?, status}` | `400` if the state does not exist |
| `PUT /cities/{id}` | Super Admin, Admin | as POST | |
| `PATCH /cities/{id}/status` | Super Admin, Admin | `{status}` | |
| `GET /categories` | Super Admin, Admin | `search`, `status` | In the app's order |
| `GET /categories/active` | Super Admin, Admin | | `[{id, name}]` for dropdowns |
| `GET /categories/{id}` | Super Admin, Admin | | |
| `POST /categories` | Super Admin, Admin | `{name, slug?, icon, color, has_subcategories, show_graph, description, status}` | |
| `PUT /categories/{id}` | Super Admin, Admin | as POST | |
| `PATCH /categories/{id}/status` | Super Admin, Admin | `{status}` | |
| `GET /subcategories` | Super Admin, Admin | `category_id`, `search`, `status` | Each with `category_name` |
| `GET /subcategories/{id}` | Super Admin, Admin | | |
| `POST /subcategories` | Super Admin, Admin | `{category_id, name, slug?, status}` | `400` if the category does not exist |
| `PUT /subcategories/{id}` | Super Admin, Admin | as POST | |
| `PATCH /subcategories/{id}/status` | Super Admin, Admin | `{status}` | |
| `GET /health` | public | | Outside `/api/v1` |

## How it maps to the existing tables

| API | Table | Notes |
|---|---|---|
| users | `tbl_users` | `mobile` is the `phone` column; `username` is made from the email |
| states | `tbl_states` | No `code` column: the `slug` (e.g. `tamil-nadu`) identifies a state in the app's addresses |
| cities | `tbl_cities` | |
| categories | `tbl_categories` | The app uses an icon and colour, not an image |
| subcategories | `tbl_subcategories` | No description column |

Migration `../backend/database/migrations/007-api-constraints.sql` added `updatedOn` to states and cities, unique
names and slugs, and foreign keys from cities to states and from sub categories to categories. It drops and renames
nothing.
