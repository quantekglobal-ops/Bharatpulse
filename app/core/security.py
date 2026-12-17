"""Passwords (passlib + bcrypt), access tokens (JWT) and the dependencies that protect endpoints.

Every endpoint except POST /auth/login needs the header  Authorization: Bearer <token>.
The token alone is not trusted: each request also loads the user, so a user who has been switched off,
deleted or given a new password is refused at once, even with a token that has not expired yet.
"""

import hashlib
from datetime import UTC, datetime, timedelta

import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from passlib.context import CryptContext
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.database import get_db
from app.models.user import USER_ROLES, User

# ---------------------------------------------------------------- passwords

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# bcrypt reads at most 72 bytes of a password.
MAX_PASSWORD_BYTES = 72

# Checked against when the email is unknown, so a wrong email takes as long as a wrong password.
_DUMMY_HASH = pwd_context.hash("not-a-real-password")


def hash_password(password: str) -> str:
    if len(password.encode("utf-8")) > MAX_PASSWORD_BYTES:
        raise ValueError(f"Password must be at most {MAX_PASSWORD_BYTES} bytes")
    return pwd_context.hash(password)


def verify_password(password: str, password_hash: str | None) -> bool:
    """False for a wrong password, a missing user (password_hash None) or a malformed hash, in about the same time."""
    if len(password.encode("utf-8")) > MAX_PASSWORD_BYTES:
        password, password_hash = "x", None
    try:
        matches = pwd_context.verify(password, password_hash or _DUMMY_HASH)
    except (ValueError, TypeError):
        return False
    return matches and password_hash is not None


# ---------------------------------------------------------------- tokens


def _password_version(password_hash: str) -> str:
    """Changes whenever the password does, which cancels the tokens issued before."""
    return hashlib.sha256(password_hash.encode("utf-8")).hexdigest()[:16]


def create_access_token(user: User) -> tuple[str, int]:
    """A signed token for the user, and how many seconds it lasts."""
    now = datetime.now(UTC)
    expires_in = settings.jwt_expire_minutes * 60
    payload = {
        "sub": str(user.id),
        "role": user.role,
        "pv": _password_version(user.password_hash),
        "iat": now,
        "exp": now + timedelta(seconds=expires_in),
    }
    return jwt.encode(payload, settings.jwt_secret, algorithm=settings.jwt_algorithm), expires_in


def unauthorized(message: str) -> HTTPException:
    return HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail=message,
        headers={"WWW-Authenticate": "Bearer"},
    )


def forbidden(message: str) -> HTTPException:
    return HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail=message)


SIGN_IN_AGAIN = "Your session has ended. Please sign in again."

bearer_scheme = HTTPBearer(auto_error=False, description="The access_token from POST /api/v1/auth/login")


def get_current_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer_scheme),
    db: Session = Depends(get_db),
) -> User:
    """The signed-in user, or 401 when the token is missing, invalid, expired or no longer valid for that user."""
    if credentials is None or not credentials.credentials:
        raise unauthorized("Please sign in. Send the token as: Authorization: Bearer <token>")
    try:
        payload = jwt.decode(
            credentials.credentials,
            settings.jwt_secret,
            algorithms=[settings.jwt_algorithm],
            options={"require": ["exp", "iat", "sub"]},
        )
        user_id = int(payload["sub"])
    except jwt.ExpiredSignatureError:
        raise unauthorized("Your session has expired. Please sign in again.") from None
    except (jwt.InvalidTokenError, KeyError, TypeError, ValueError):
        raise unauthorized("Invalid token. Please sign in again.") from None

    user = db.get(User, user_id)
    if user is None or payload.get("pv") != _password_version(user.password_hash):
        raise unauthorized(SIGN_IN_AGAIN)
    if not user.is_active:
        raise unauthorized("Your account is inactive. Ask an admin to switch it on.")
    return user


def require_admin(user: User = Depends(get_current_user)) -> User:
    """Every protected endpoint is for Super Admins and Admins, who have the same rights."""
    if user.role not in USER_ROLES:
        raise forbidden("Only Super Admins and Admins can do this.")
    return user
