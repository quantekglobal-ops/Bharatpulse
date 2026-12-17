"""Request and response shapes for sub categories."""

from pydantic import BaseModel, Field

from app.models.subcategory import SubCategory
from app.schemas.common import Name, OptionalSlug, Status, Timestamps


class SubCategoryInput(BaseModel):
    category_id: int = Field(gt=0)
    name: Name
    # Left out, it is the category's slug and the name, e.g. "fuel-prices-petrol".
    slug: OptionalSlug = None
    status: Status = 1


class SubCategoryOut(Timestamps):
    id: int
    category_id: int
    category_name: str
    category_status: Status
    name: str
    slug: str
    status: Status

    @classmethod
    def of(cls, sub: SubCategory) -> "SubCategoryOut":
        return cls(
            id=sub.id, category_id=sub.category_id, category_name=sub.category.name,
            category_status=sub.category.status, name=sub.name, slug=sub.slug, status=sub.status,
            created_at=sub.created_on, updated_at=sub.updated_on,
        )
