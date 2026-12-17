"""Cities: list, add, edit, switch on or off. No delete: prices refer to them."""

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models.city import City
from app.models.state import State
from app.schemas.city import CityInput
from app.schemas.common import Pagination, slugify
from app.services.common import bad_request, commit, conflict, exists, matching, not_found, paginate

DUPLICATE = "This state already has a city with this name, or the slug is taken."


def list_cities(
    db: Session, page: int, limit: int, search: str | None, status_filter: int | None, state_id: int | None
) -> tuple[list[City], Pagination]:
    stmt = select(City).join(City.state).order_by(City.name)
    stmt = matching(stmt, search, [City.name, City.slug, State.name])
    if status_filter is not None:
        stmt = stmt.where(City.status == status_filter)
    if state_id is not None:
        stmt = stmt.where(City.state_id == state_id)
    return paginate(db, stmt, page, limit)


def get_city(db: Session, city_id: int) -> City:
    city = db.get(City, city_id)
    if city is None:
        raise not_found("city")
    return city


def _check(db: Session, data: CityInput, exclude_id: int | None = None) -> str:
    """The state exists, the name is new in it and the slug is new everywhere. Gives the slug."""
    if db.get(State, data.state_id) is None:
        raise bad_request(f"state_id: State {data.state_id} does not exist.")
    slug = data.slug or slugify(data.name)
    if not slug:
        raise bad_request("slug: Enter a slug: one cannot be made from this name.")
    others = select(City).where(City.id != exclude_id) if exclude_id is not None else select(City)
    if exists(db, others.where(City.state_id == data.state_id, func.lower(City.name) == data.name.lower())):
        raise conflict(f'This state already has a city named "{data.name}".')
    if exists(db, others.where(City.slug == slug)):
        raise conflict(f'The slug "{slug}" is already used by another city.')
    return slug


def create_city(db: Session, data: CityInput) -> City:
    slug = _check(db, data)
    city = City(state_id=data.state_id, name=data.name, slug=slug, status=data.status)
    db.add(city)
    commit(db, DUPLICATE)
    db.refresh(city)
    return city


def update_city(db: Session, city_id: int, data: CityInput) -> City:
    city = get_city(db, city_id)
    slug = _check(db, data, exclude_id=city.id)
    city.state_id, city.name, city.slug, city.status = data.state_id, data.name, slug, data.status
    commit(db, DUPLICATE)
    db.expire(city, ["state"])
    db.refresh(city)
    return city


def set_status(db: Session, city_id: int, new_status: int) -> City:
    city = get_city(db, city_id)
    city.status = new_status
    db.commit()
    db.refresh(city)
    return city
