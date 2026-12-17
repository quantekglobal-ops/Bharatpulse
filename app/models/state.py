"""ORM model for the existing tbl_states table."""

from datetime import datetime

from sqlalchemy import DateTime, Integer, String, func
from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base


class State(Base):
    __tablename__ = "tbl_states"

    id: Mapped[int] = mapped_column("stateId", Integer, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column("stateName", String(50), unique=True)
    # Part of the app's addresses, e.g. "telangana".
    slug: Mapped[str] = mapped_column("state_slug", String(50), unique=True)
    status: Mapped[int] = mapped_column("state_status", Integer, default=1)
    created_on: Mapped[datetime] = mapped_column("createdOn", DateTime, server_default=func.now())
    updated_on: Mapped[datetime] = mapped_column("updatedOn", DateTime, server_default=func.now(), onupdate=func.now())
