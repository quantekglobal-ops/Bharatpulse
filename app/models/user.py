"""ORM model for the existing tbl_users table."""

from datetime import datetime

from sqlalchemy import DateTime, Enum, Integer, String, func
from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base

# Two roles with the same rights: both can use the whole Admin Panel, including Manage Users (migration 010).
SUPERADMIN = "superadmin"
ADMIN = "admin"
USER_ROLES = (SUPERADMIN, ADMIN)


class User(Base):
    __tablename__ = "tbl_users"

    id: Mapped[int] = mapped_column("userId", Integer, primary_key=True, autoincrement=True)
    full_name: Mapped[str] = mapped_column("fullname", String(100))
    email: Mapped[str] = mapped_column("emailId", String(150), unique=True)
    # The "mobile" of the API.
    phone: Mapped[str | None] = mapped_column(String(20), unique=True, nullable=True)
    username: Mapped[str] = mapped_column(String(50), unique=True)
    password_hash: Mapped[str] = mapped_column(String(100))
    role: Mapped[str] = mapped_column(Enum(*USER_ROLES, native_enum=False), default=ADMIN)
    # 1 active, 0 inactive.
    status: Mapped[int] = mapped_column(Integer, default=1)
    last_login_on: Mapped[datetime | None] = mapped_column("lastLoginOn", DateTime, nullable=True)
    # The column is spelled "craetedOn" in the database.
    created_on: Mapped[datetime] = mapped_column("craetedOn", DateTime, server_default=func.now())
    updated_on: Mapped[datetime] = mapped_column(
        "updatedOn", DateTime, server_default=func.now(), onupdate=func.now()
    )

    @property
    def is_active(self) -> bool:
        return self.status == 1
