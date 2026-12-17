from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.core.errors import catch_unexpected_errors, register_error_handlers
from app.routers import auth, categories, cities, states, subcategories, users

API_PREFIX = "/api/v1"

app = FastAPI(
    title=settings.app_name,
    description=(
        "REST API for the infonow Admin Panel.\n\n"
        "Sign in with **POST /api/v1/auth/login**, then press **Authorize** and paste the `access_token`. "
        "Every other endpoint needs it."
    ),
    version=settings.app_version,
)

# Before CORS, so CORS wraps it and even a 500 answer is readable by the Admin Panel.
catch_unexpected_errors(app)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=False,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type"],
)

register_error_handlers(app)

# POST /auth/login is public; every other route checks the Bearer token (see core/security.py).
for router in (auth.router, users.router, states.router, cities.router, categories.router, subcategories.router):
    app.include_router(router, prefix=API_PREFIX)


@app.get("/", include_in_schema=False)
def home():
    return {"success": True, "message": "Welcome to the BharatPulse REST API. Docs: /docs"}


@app.get("/health", tags=["Health"])
def health_check():
    return {"success": True, "message": "Application is running"}
