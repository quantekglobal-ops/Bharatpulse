"""Sub categories: /api/v1/subcategories. Super Admins and Admins only. No delete."""

from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import require_admin
from app.routers.params import ListParams, list_params
from app.schemas.common import ApiResponse, PagedResponse, StatusInput
from app.schemas.subcategory import SubCategoryInput, SubCategoryOut
from app.services import subcategory_service

router = APIRouter(prefix="/subcategories", tags=["Sub Categories"], dependencies=[Depends(require_admin)])


@router.get("", response_model=PagedResponse[SubCategoryOut])
def list_subcategories(
    params: ListParams = Depends(list_params),
    category_id: int | None = Query(None, ge=1, description="Only this category's sub categories"),
    db: Session = Depends(get_db),
):
    """In the app's order, with each one's category_name. `search` looks in the name, slug and category name."""
    subs, pagination = subcategory_service.list_subcategories(
        db, params.page, params.limit, params.search, params.status, category_id
    )
    return PagedResponse(message="Sub categories.", data=[SubCategoryOut.of(s) for s in subs], pagination=pagination)


@router.get("/{subcategory_id}", response_model=ApiResponse[SubCategoryOut])
def get_subcategory(subcategory_id: int, db: Session = Depends(get_db)):
    return ApiResponse(message="Sub category.", data=SubCategoryOut.of(subcategory_service.get_subcategory(db, subcategory_id)))


@router.post("", response_model=ApiResponse[SubCategoryOut], status_code=status.HTTP_201_CREATED)
def create_subcategory(data: SubCategoryInput, db: Session = Depends(get_db)):
    """`category_id` must exist (400 if not). Leave `slug` out to make it from the category's slug and the name."""
    sub = subcategory_service.create_subcategory(db, data)
    return ApiResponse(message=f'Sub category "{sub.name}" added.', data=SubCategoryOut.of(sub))


@router.put("/{subcategory_id}", response_model=ApiResponse[SubCategoryOut])
def update_subcategory(subcategory_id: int, data: SubCategoryInput, db: Session = Depends(get_db)):
    sub = subcategory_service.update_subcategory(db, subcategory_id, data)
    return ApiResponse(message=f'Sub category "{sub.name}" saved.', data=SubCategoryOut.of(sub))


@router.patch("/{subcategory_id}/status", response_model=ApiResponse[SubCategoryOut])
def set_status(subcategory_id: int, data: StatusInput, db: Session = Depends(get_db)):
    sub = subcategory_service.set_status(db, subcategory_id, data.status)
    return ApiResponse(
        message=f'Sub category "{sub.name}" is now {"active" if sub.status else "inactive"}.',
        data=SubCategoryOut.of(sub),
    )
