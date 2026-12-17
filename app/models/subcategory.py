"""ORM model for the existing tbl_subcategories table."""

from datetime import datetime

from sqlalchemy import DateTime, ForeignKey, Integer, String, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base
from app.models.category import Category


class SubCategory(Base):
    __tablename__ = "tbl_subcategories"

    id: Mapped[int] = mapped_column("subcat_id", Integer, primary_key=True, autoincrement=True)
    category_id: Mapped[int] = mapped_column("catId", Integer, ForeignKey("tbl_categories.catId"))
    name: Mapped[str] = mapped_column("subcat_name", String(50))
    slug: Mapped[str] = mapped_column("subcat_slug", String(50), unique=True)
    sort_order: Mapped[int] = mapped_column("subcat_order", Integer, default=1)
    status: Mapped[int] = mapped_column("subcat_status", Integer, default=1)
    # Spelled in lower case in this table.
    created_on: Mapped[datetime] = mapped_column("createdon", DateTime, server_default=func.now())
    updated_on: Mapped[datetime] = mapped_column("updatedon", DateTime, server_default=func.now(), onupdate=func.now())

    category: Mapped[Category] = relationship(lazy="joined")
