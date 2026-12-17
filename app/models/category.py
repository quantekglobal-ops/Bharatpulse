"""ORM model for the existing tbl_categories table."""

from datetime import datetime

from sqlalchemy import DateTime, Enum, Integer, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base


class Category(Base):
    __tablename__ = "tbl_categories"

    id: Mapped[int] = mapped_column("catId", Integer, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column("cat_name", String(50), unique=True)
    slug: Mapped[str] = mapped_column("cat_slug", String(50), unique=True)
    # A Material Icons name, e.g. "LocalGasStation", and the app's colour name for it, e.g. "orange".
    icon: Mapped[str] = mapped_column("cat_icon", String(50))
    color: Mapped[str] = mapped_column("cat_color", String(10))
    sort_order: Mapped[int] = mapped_column("cat_order", Integer, default=1)
    # 'Y' or 'N' in the database.
    has_subcategories: Mapped[str] = mapped_column("is_subcategory", Enum("Y", "N", native_enum=False), default="Y")
    show_graph: Mapped[str] = mapped_column("is_graph", Enum("Y", "N", native_enum=False), default="N")
    description: Mapped[str] = mapped_column(Text, default="")
    status: Mapped[int] = mapped_column("cat_status", Integer, default=1)
    created_on: Mapped[datetime] = mapped_column("createdOn", DateTime, server_default=func.now())
    updated_on: Mapped[datetime] = mapped_column("updatedOn", DateTime, server_default=func.now(), onupdate=func.now())
