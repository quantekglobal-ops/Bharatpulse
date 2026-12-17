"""Request and response shapes for categories."""

import re

from pydantic import BaseModel, Field, field_validator

from app.models.category import Category
from app.schemas.common import Name, OptionalSlug, Status, Timestamps


class CategoryInput(BaseModel):
    name: Name
    slug: OptionalSlug = None
    # A Material Icons name, e.g. "LocalGasStation", and the app's colour name, e.g. "orange".
    icon: str = Field(default="Category", min_length=1, max_length=50)
    color: str = Field(default="indigo", min_length=1, max_length=10)
    # Whether it is split into sub categories, or opens straight on its content.
    has_subcategories: bool = True
    # Whether the app shows a price graph for it.
    show_graph: bool = False
    description: str = Field(default="", max_length=1000)
    status: Status = 1

    @field_validator("icon")
    @classmethod
    def check_icon(cls, value: str) -> str:
        value = value.strip()
        if not re.fullmatch(r"[A-Za-z][A-Za-z0-9]*", value):
            raise ValueError('Use the icon\'s code, like "LocalGasStation"')
        return value

    @field_validator("color")
    @classmethod
    def check_color(cls, value: str) -> str:
        value = value.strip().lower()
        if not re.fullmatch(r"[a-z]+", value):
            raise ValueError('Use a colour name, like "orange"')
        return value

    @field_validator("description")
    @classmethod
    def trim(cls, value: str) -> str:
        return value.strip()


class CategoryOut(Timestamps):
    id: int
    name: str
    slug: str
    icon: str
    color: str
    has_subcategories: bool
    show_graph: bool
    description: str
    status: Status

    @classmethod
    def of(cls, category: Category) -> "CategoryOut":
        return cls(
            id=category.id, name=category.name, slug=category.slug, icon=category.icon, color=category.color,
            has_subcategories=category.has_subcategories == "Y", show_graph=category.show_graph == "Y",
            description=category.description or "", status=category.status,
            created_at=category.created_on, updated_at=category.updated_on,
        )
