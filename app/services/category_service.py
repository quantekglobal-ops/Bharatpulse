"""Categories: list, add, edit, switch on or off. No delete: sub categories, prices and ads refer to them."""

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models.category import Category
from app.schemas.category import CategoryInput
from app.schemas.common import Pagination, slugify
from app.services.common import bad_request, commit, conflict, exists, matching, not_found, paginate

DUPLICATE = "A category with this name or slug already exists."


def _yn(value: bool) -> str:
    return "Y" if value else "N"


def list_categories(
    db: Session, page: int, limit: int, search: str | None, status_filter: int | None
) -> tuple[list[Category], Pagination]:
    stmt = select(Category).order_by(Category.sort_order, Category.id)
    stmt = matching(stmt, search, [Category.name, Category.slug])
    if status_filter is not None:
        stmt = stmt.where(Category.status == status_filter)
    return paginate(db, stmt, page, limit)


def active_categories(db: Session) -> list[Category]:
    return list(db.scalars(select(Category).where(Category.status == 1).order_by(Category.name)))


def get_category(db: Session, category_id: int) -> Category:
    category = db.get(Category, category_id)
    if category is None:
        raise not_found("category")
    return category


def _check(db: Session, data: CategoryInput, exclude_id: int | None = None) -> str:
    slug = data.slug or slugify(data.name)
    if not slug:
        raise bad_request("slug: Enter a slug: one cannot be made from this name.")
    others = select(Category).where(Category.id != exclude_id) if exclude_id is not None else select(Category)
    if exists(db, others.where(func.lower(Category.name) == data.name.lower())):
        raise conflict(f'A category named "{data.name}" already exists.')
    if exists(db, others.where(Category.slug == slug)):
        raise conflict(f'The slug "{slug}" is already used by another category.')
    return slug


def _apply(category: Category, data: CategoryInput, slug: str) -> None:
    category.name = data.name
    category.slug = slug
    category.icon = data.icon
    category.color = data.color
    category.has_subcategories = _yn(data.has_subcategories)
    category.show_graph = _yn(data.show_graph)
    category.description = data.description
    category.status = data.status


def create_category(db: Session, data: CategoryInput) -> Category:
    slug = _check(db, data)
    category = Category()
    _apply(category, data, slug)
    db.add(category)
    commit(db, DUPLICATE)
    db.refresh(category)
    return category


def update_category(db: Session, category_id: int, data: CategoryInput) -> Category:
    category = get_category(db, category_id)
    _apply(category, data, _check(db, data, exclude_id=category.id))
    commit(db, DUPLICATE)
    db.refresh(category)
    return category


def set_status(db: Session, category_id: int, new_status: int) -> Category:
    category = get_category(db, category_id)
    category.status = new_status
    db.commit()
    db.refresh(category)
    return category
