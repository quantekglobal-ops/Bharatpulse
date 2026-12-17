"""States: list, add, edit, switch on or off. No delete: cities and prices refer to them."""

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models.state import State
from app.schemas.common import Pagination, slugify
from app.schemas.state import StateInput
from app.services.common import bad_request, commit, conflict, exists, matching, not_found, paginate

DUPLICATE = "A state with this name or slug already exists."


def list_states(
    db: Session, page: int, limit: int, search: str | None, status_filter: int | None
) -> tuple[list[State], Pagination]:
    stmt = matching(select(State).order_by(State.name), search, [State.name, State.slug])
    if status_filter is not None:
        stmt = stmt.where(State.status == status_filter)
    return paginate(db, stmt, page, limit)


def active_states(db: Session) -> list[State]:
    return list(db.scalars(select(State).where(State.status == 1).order_by(State.name)))


def get_state(db: Session, state_id: int) -> State:
    state = db.get(State, state_id)
    if state is None:
        raise not_found("state")
    return state


def _slug(data: StateInput) -> str:
    slug = data.slug or slugify(data.name)
    if not slug:
        raise bad_request("slug: Enter a slug: one cannot be made from this name.")
    return slug


def _assert_unique(db: Session, name: str, slug: str, exclude_id: int | None = None) -> None:
    others = select(State).where(State.id != exclude_id) if exclude_id is not None else select(State)
    if exists(db, others.where(func.lower(State.name) == name.lower())):
        raise conflict(f'A state named "{name}" already exists.')
    if exists(db, others.where(State.slug == slug)):
        raise conflict(f'The slug "{slug}" is already used by another state.')


def create_state(db: Session, data: StateInput) -> State:
    slug = _slug(data)
    _assert_unique(db, data.name, slug)
    state = State(name=data.name, slug=slug, status=data.status)
    db.add(state)
    commit(db, DUPLICATE)
    db.refresh(state)
    return state


def update_state(db: Session, state_id: int, data: StateInput) -> State:
    state = get_state(db, state_id)
    slug = _slug(data)
    _assert_unique(db, data.name, slug, exclude_id=state.id)
    state.name, state.slug, state.status = data.name, slug, data.status
    commit(db, DUPLICATE)
    db.refresh(state)
    return state


def set_status(db: Session, state_id: int, new_status: int) -> State:
    state = get_state(db, state_id)
    state.status = new_status
    db.commit()
    db.refresh(state)
    return state
