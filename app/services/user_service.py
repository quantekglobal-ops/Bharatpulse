"""Users: list, add, edit, switch on or off, delete. Admins only (see routers/users.py)."""

import re

from fastapi import HTTPException, status
from sqlalchemy import func, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.core.security import hash_password
from app.models.user import User
from app.schemas.common import Pagination
from app.schemas.user import UserInput
from app.services.common import commit, conflict, exists, matching, not_found, paginate

DUPLICATE = "A user with this email or mobile number already exists."


def list_users(
    db: Session, page: int, limit: int, search: str | None, status_filter: int | None
) -> tuple[list[User], Pagination]:
    stmt = select(User).order_by(User.created_on.desc(), User.id.desc())
    stmt = matching(stmt, search, [User.full_name, User.email, User.phone])
    if status_filter is not None:
        stmt = stmt.where(User.status == status_filter)
    return paginate(db, stmt, page, limit)


def get_user(db: Session, user_id: int) -> User:
    user = db.get(User, user_id)
    if user is None:
        raise not_found("user")
    return user


def _assert_unique(db: Session, email: str, mobile: str, exclude_id: int | None = None) -> None:
    others = select(User).where(User.id != exclude_id) if exclude_id is not None else select(User)
    if exists(db, others.where(func.lower(User.email) == email)):
        raise conflict(f"A user with the email {email} already exists.")
    if exists(db, others.where(User.phone == mobile)):
        raise conflict(f"A user with the mobile number {mobile} already exists.")


def _username_for(db: Session, email: str) -> str:
    """tbl_users needs a unique username; the API does not ask for one, so it is made from the email."""
    base = re.sub(r"[^a-z0-9_.-]", "", email.split("@")[0].lower())[:40] or "user"
    taken = set(db.scalars(select(User.username).where(User.username.like(f"{base}%"))))
    if base not in taken:
        return base
    number = 2
    while f"{base}{number}" in taken:
        number += 1
    return f"{base}{number}"


def create_user(db: Session, data: UserInput) -> User:
    if not data.password:
        raise HTTPException(status_code=422, detail="password: Enter a password for the new user")
    email = str(data.email).lower()
    _assert_unique(db, email, data.mobile)
    user = User(
        full_name=data.name,
        email=email,
        phone=data.mobile,
        username=_username_for(db, email),
        password_hash=hash_password(data.password),
        role=data.role,
        status=data.status,
    )
    db.add(user)
    commit(db, DUPLICATE)
    db.refresh(user)
    return user


def _guard_self(current: User, user: User, new_status: int | None = None) -> None:
    """A Super Admin cannot lock themselves out by switching off their own account."""
    if current.id == user.id and new_status == 0:
        raise conflict("You cannot switch off your own account.")


def update_user(db: Session, current: User, user_id: int, data: UserInput) -> User:
    """A new password cancels the user's earlier tokens (see core/security.py)."""
    user = get_user(db, user_id)
    _guard_self(current, user, new_status=data.status)
    email = str(data.email).lower()
    _assert_unique(db, email, data.mobile, exclude_id=user.id)
    user.full_name = data.name
    user.email = email
    user.phone = data.mobile
    user.role = data.role
    user.status = data.status
    if data.password:
        user.password_hash = hash_password(data.password)
    commit(db, DUPLICATE)
    db.refresh(user)
    return user


def set_status(db: Session, current: User, user_id: int, new_status: int) -> User:
    """Switched off, a user cannot sign in and their tokens stop working at once."""
    user = get_user(db, user_id)
    _guard_self(current, user, new_status=new_status)
    user.status = new_status
    db.commit()
    db.refresh(user)
    return user


def delete_user(db: Session, current: User, user_id: int) -> None:
    user = get_user(db, user_id)
    if current.id == user.id:
        raise conflict("You cannot delete your own account.")
    db.delete(user)
    try:
        db.commit()
    except IntegrityError as error:
        db.rollback()
        raise conflict("This user cannot be deleted because other records refer to it. Switch it off instead.") from error
