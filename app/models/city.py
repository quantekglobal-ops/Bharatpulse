"""ORM model for the existing tbl_cities table."""

from datetime import datetime

from sqlalchemy import DateTime, ForeignKey, Integer, String, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base
from app.models.state import State


class City(Base):
    __tablename__ = "tbl_cities"

    id: Mapped[int] = mapped_column("cityId", Integer, primary_key=True, autoincrement=True)
    state_id: Mapped[int] = mapped_column("stateId", Integer, ForeignKey("tbl_states.stateId"))
    name: Mapped[str] = mapped_column("city_name", String(50))
    slug: Mapped[str] = mapped_column("city_slug", String(50), unique=True)
    status: Mapped[int] = mapped_column("city_status", Integer, default=1)
    created_on: Mapped[datetime] = mapped_column("createdOn", DateTime, server_default=func.now())
    updated_on: Mapped[datetime] = mapped_column("updatedOn", DateTime, server_default=func.now(), onupdate=func.now())

    state: Mapped[State] = relationship(lazy="joined")
