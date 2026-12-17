"""Request and response shapes for users."""

import re
from datetime import UTC, datetime
from typing import Literal

from pydantic import BaseModel, EmailStr, Field, field_validator

from app.core.security import MAX_PASSWORD_BYTES
from app.models.user import User
from app.schemas.common import Status, Timestamps, _clean_name

# Same rights; the role is a label (see models/user.py).
Role = Literal["superadmin", "admin"]

MIN_PASSWORD_LENGTH = 8
# An Indian mobile number: 10 digits, starting 6 to 9.
MOBILE_PATTERN = re.compile(r"^[6-9]\d{9}$")


class UserInput(BaseModel):
    """POST /users and PUT /users/{id}. The password is required when adding; on update, leave it out to keep it."""

    name: str = Field(min_length=1, max_length=100)
    email: EmailStr = Field(max_length=150)
    mobile: str
    # Left out, a new account is an Admin, as in the database.
    role: Role = "admin"
    status: Status = 1
    password: str | None = None

    @field_validator("name")
    @classmethod
    def clean_name(cls, value: str) -> str:
        return _clean_name(value)

    @field_validator("mobile", mode="before")
    @classmethod
    def clean_mobile(cls, value: object) -> object:
        if not isinstance(value, str):
            return value
        # Spaces and dashes typed between the digits are dropped.
        digits = re.sub(r"[\s-]", "", value)
        if not MOBILE_PATTERN.match(digits):
            raise ValueError("Enter a 10-digit mobile number, like 9876543210")
        return digits

    @field_validator("password", mode="before")
    @classmethod
    def empty_password_is_none(cls, value: object) -> object:
        return None if value == "" else value

    @field_validator("password")
    @classmethod
    def password_rules(cls, value: str | None) -> str | None:
        if value is None:
            return None
        if len(value) < MIN_PASSWORD_LENGTH:
            raise ValueError(f"Use at least {MIN_PASSWORD_LENGTH} characters")
        if len(value.encode("utf-8")) > MAX_PASSWORD_BYTES:
            raise ValueError(f"Use at most {MAX_PASSWORD_BYTES} bytes")
        return value


class UserOut(Timestamps):
    id: int
    name: str
    email: str
    mobile: str
    role: Role
    status: Status
    last_login_at: datetime | None = None

    @classmethod
    def of(cls, user: User) -> "UserOut":
        return cls(
            id=user.id,
            name=user.full_name,
            email=user.email,
            mobile=user.phone or "",
            role=user.role,
            status=1 if user.is_active else 0,
            # Sign-in times are stored in UTC; the others are the database's local time.
            last_login_at=user.last_login_on.replace(tzinfo=UTC) if user.last_login_on else None,
            created_at=user.created_on,
            updated_at=user.updated_on,
        )
