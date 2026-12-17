"""Sub categories: list, add, edit, switch on or off. No delete: prices and news refer to them."""

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models.category import Category
from app.models.subcategory import SubCategory
from app.schemas.common import MAX_SLUG, Pagination, slugify
from app.schemas.subcategory import SubCategoryInput
from app.services.common import bad_request, commit, conflict, exists, matching, not_found, paginate

DUPLICATE = "This category already has a sub category with this name, or the slug is taken."


def list_subcategories(
    db: Session, page: int, limit: int, search: str | None, status_filter: int | None, category_id: int | None
) -> tuple[list[SubCategory], Pagination]:
    stmt = select(SubCategory).join(SubCategory.category).order_by(Category.sort_order, Category.id, SubCategory.sort_order, SubCategory.id)
    stmt = matching(stmt, search, [SubCategory.name, SubCategory.slug, Category.name])
    if status_filter is not None:
        stmt = stmt.where(SubCategory.status == status_filter)
    if category_id is not None:
        stmt = stmt.where(SubCategory.category_id == category_id)
    return paginate(db, stmt, page, limit)


def get_subcategory(db: Session, subcategory_id: int) -> SubCategory:
    sub = db.get(SubCategory, subcategory_id)
    if sub is None:
        raise not_found("sub category")
    return sub


def _check(db: Session, data: SubCategoryInput, exclude_id: int | None = None) -> str:
    """The category exists, the name is new in it and the slug is new everywhere. Gives the slug."""
    category = db.get(Category, data.category_id)
    if category is None:
        raise bad_request(f"category_id: Category {data.category_id} does not exist.")
    # Like the existing ones: "fuel-prices-petrol".
    slug = data.slug or slugify(f"{category.slug}-{data.name}")[:MAX_SLUG].strip("-")
    if not slug:
        raise bad_request("slug: Enter a slug: one cannot be made from this name.")
    others = select(SubCategory).where(SubCategory.id != exclude_id) if exclude_id is not None else select(SubCategory)
    if exists(db, others.where(SubCategory.category_id == data.category_id, func.lower(SubCategory.name) == data.name.lower())):
        raise conflict(f'This category already has a sub category named "{data.name}".')
    if exists(db, others.where(SubCategory.slug == slug)):
        raise conflict(f'The slug "{slug}" is already used by another sub category.')
    return slug


def create_subcategory(db: Session, data: SubCategoryInput) -> SubCategory:
    slug = _check(db, data)
    sub = SubCategory(category_id=data.category_id, name=data.name, slug=slug, status=data.status)
    db.add(sub)
    commit(db, DUPLICATE)
    db.refresh(sub)
    return sub


def update_subcategory(db: Session, subcategory_id: int, data: SubCategoryInput) -> SubCategory:
    sub = get_subcategory(db, subcategory_id)
    slug = _check(db, data, exclude_id=sub.id)
    sub.category_id, sub.name, sub.slug, sub.status = data.category_id, data.name, slug, data.status
    commit(db, DUPLICATE)
    db.expire(sub, ["category"])
    db.refresh(sub)
    return sub


def set_status(db: Session, subcategory_id: int, new_status: int) -> SubCategory:
    sub = get_subcategory(db, subcategory_id)
    sub.status = new_status
    db.commit()
    db.refresh(sub)
    return sub
