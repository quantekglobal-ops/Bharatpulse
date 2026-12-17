"""Application settings, read from the .env file next to the app folder (or from environment variables).

Database credentials and the JWT secret have no defaults: the API will not start without them.
"""

from functools import lru_cache
from pathlib import Path

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict
from sqlalchemy.engine import URL

# RestApis/.env, wherever the server is started from.
ENV_FILE = Path(__file__).resolve().parents[2] / ".env"


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=ENV_FILE, env_file_encoding="utf-8", extra="ignore")

    app_name: str = "BharatPulse REST API"
    app_version: str = "1.0.0"
    debug: bool = False

    db_host: str = "localhost"
    db_port: int = 3306
    db_name: str
    db_user: str
    # May be empty (a local MySQL without a password), but must be set.
    db_password: str

    # Signs the tokens. At least 32 characters; make one with: python -c "import secrets; print(secrets.token_urlsafe(48))"
    jwt_secret: str = Field(min_length=32)
    jwt_algorithm: str = "HS256"
    jwt_expire_minutes: int = Field(default=480, ge=1)

    # Slows down password guessing on POST /auth/login.
    login_max_failures: int = 5
    login_lockout_minutes: int = 15

    # Comma separated list of origins allowed to call the API from a browser.
    cors_origins: str = "http://localhost:5173,http://localhost:3000"

    @property
    def database_url(self) -> URL:
        return URL.create(
            "mysql+pymysql",
            username=self.db_user,
            password=self.db_password,
            host=self.db_host,
            port=self.db_port,
            database=self.db_name,
            query={"charset": "utf8mb4"},
        )

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()
