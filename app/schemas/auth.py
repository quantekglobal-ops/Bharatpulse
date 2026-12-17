"""Sign-in shapes."""

from typing import Literal

from pydantic import BaseModel, EmailStr, Field

from app.schemas.user import UserOut


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=200)


class LoginData(BaseModel):
    access_token: str
    token_type: Literal["bearer"] = "bearer"
    # Seconds until the token expires.
    expires_in: int
    user: UserOut
