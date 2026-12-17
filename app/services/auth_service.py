"""Sign-in: checks the email and password and issues a JWT."""

from datetime import UTC, datetime

from fastapi import HTTPException, status
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.core.login_throttle import login_throttle
from app.core.security import create_access_token, forbidden, unauthorized, verify_password
from app.models.user import User
from app.schemas.auth import LoginData
from app.schemas.user import UserOut

INVALID_LOGIN = "Incorrect email or password."


def login(db: Session, email: str, password: str) -> LoginData:
    key = email.strip().lower()
    locked_for = login_throttle.seconds_locked(key)
    if locked_for:
        minutes = -(-locked_for // 60)
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail=f"Too many failed sign-ins. Try again in {minutes} minute{'s' if minutes != 1 else ''}.",
            headers={"Retry-After": str(locked_for)},
        )

    user = db.scalars(select(User).where(func.lower(User.email) == key)).first()
    # verify_password runs even for an unknown email, so both take the same time.
    if not verify_password(password, user.password_hash if user else None) or user is None:
        login_throttle.record_failure(key)
        raise unauthorized(INVALID_LOGIN)
    login_throttle.reset(key)
    # Said only to someone who knows the password.
    if not user.is_active:
        raise forbidden("Your account is inactive. Ask an admin to switch it on.")

    user.last_login_on = datetime.now(UTC).replace(tzinfo=None)
    db.commit()
    token, expires_in = create_access_token(user)
    return LoginData(access_token=token, expires_in=expires_in, user=UserOut.of(user))
