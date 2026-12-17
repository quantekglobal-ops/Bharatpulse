"""Cities: /api/v1/cities. Super Admins and Admins only. No delete."""

from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import require_admin
from app.routers.params import ListParams, list_params
from app.schemas.city import CityInput, CityOut
from app.schemas.common import ApiResponse, PagedResponse, StatusInput
from app.services import city_service

router = APIRouter(prefix="/cities", tags=["Cities"], dependencies=[Depends(require_admin)])


@router.get("", response_model=PagedResponse[CityOut])
def list_cities(
    params: ListParams = Depends(list_params),
    state_id: int | None = Query(None, ge=1, description="Only this state's cities"),
    db: Session = Depends(get_db),
):
    """A to Z, with each city's state_name. `search` looks in the name, slug and state name."""
    cities, pagination = city_service.list_cities(db, params.page, params.limit, params.search, params.status, state_id)
    return PagedResponse(message="Cities.", data=[CityOut.of(city) for city in cities], pagination=pagination)


@router.get("/{city_id}", response_model=ApiResponse[CityOut])
def get_city(city_id: int, db: Session = Depends(get_db)):
    return ApiResponse(message="City.", data=CityOut.of(city_service.get_city(db, city_id)))


@router.post("", response_model=ApiResponse[CityOut], status_code=status.HTTP_201_CREATED)
def create_city(data: CityInput, db: Session = Depends(get_db)):
    """`state_id` must exist (400 if not). Leave `slug` out to make it from the name."""
    city = city_service.create_city(db, data)
    return ApiResponse(message=f'City "{city.name}" added.', data=CityOut.of(city))


@router.put("/{city_id}", response_model=ApiResponse[CityOut])
def update_city(city_id: int, data: CityInput, db: Session = Depends(get_db)):
    city = city_service.update_city(db, city_id, data)
    return ApiResponse(message=f'City "{city.name}" saved.', data=CityOut.of(city))


@router.patch("/{city_id}/status", response_model=ApiResponse[CityOut])
def set_status(city_id: int, data: StatusInput, db: Session = Depends(get_db)):
    city = city_service.set_status(db, city_id, data.status)
    return ApiResponse(message=f'City "{city.name}" is now {"active" if city.status else "inactive"}.', data=CityOut.of(city))
