"""Categories: /api/v1/categories. Super Admins and Admins only. No delete."""

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import require_admin
from app.routers.params import ListParams, list_params
from app.schemas.category import CategoryInput, CategoryOut
from app.schemas.common import ApiResponse, Option, PagedResponse, StatusInput
from app.services import category_service

router = APIRouter(prefix="/categories", tags=["Categories"], dependencies=[Depends(require_admin)])


@router.get("", response_model=PagedResponse[CategoryOut])
def list_categories(params: ListParams = Depends(list_params), db: Session = Depends(get_db)):
    """In the app's order. `search` looks in the name and slug."""
    categories, pagination = category_service.list_categories(db, params.page, params.limit, params.search, params.status)
    return PagedResponse(message="Categories.", data=[CategoryOut.of(c) for c in categories], pagination=pagination)


@router.get("/active", response_model=ApiResponse[list[Option]])
def active_categories(db: Session = Depends(get_db)):
    """Active categories only, as {id, name}, for dropdowns."""
    return ApiResponse(
        message="Active categories.",
        data=[Option(id=c.id, name=c.name) for c in category_service.active_categories(db)],
    )


@router.get("/{category_id}", response_model=ApiResponse[CategoryOut])
def get_category(category_id: int, db: Session = Depends(get_db)):
    return ApiResponse(message="Category.", data=CategoryOut.of(category_service.get_category(db, category_id)))


@router.post("", response_model=ApiResponse[CategoryOut], status_code=status.HTTP_201_CREATED)
def create_category(data: CategoryInput, db: Session = Depends(get_db)):
    """Leave `slug` out to make it from the name."""
    category = category_service.create_category(db, data)
    return ApiResponse(message=f'Category "{category.name}" added.', data=CategoryOut.of(category))


@router.put("/{category_id}", response_model=ApiResponse[CategoryOut])
def update_category(category_id: int, data: CategoryInput, db: Session = Depends(get_db)):
    category = category_service.update_category(db, category_id, data)
    return ApiResponse(message=f'Category "{category.name}" saved.', data=CategoryOut.of(category))


@router.patch("/{category_id}/status", response_model=ApiResponse[CategoryOut])
def set_status(category_id: int, data: StatusInput, db: Session = Depends(get_db)):
    category = category_service.set_status(db, category_id, data.status)
    return ApiResponse(
        message=f'Category "{category.name}" is now {"active" if category.status else "inactive"}.',
        data=CategoryOut.of(category),
    )
