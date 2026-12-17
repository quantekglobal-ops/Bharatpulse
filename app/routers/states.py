"""States: /api/v1/states. Super Admins and Admins only. No delete."""

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import require_admin
from app.routers.params import ListParams, list_params
from app.schemas.common import ApiResponse, Option, PagedResponse, StatusInput
from app.schemas.state import StateInput, StateOut
from app.services import state_service

router = APIRouter(prefix="/states", tags=["States"], dependencies=[Depends(require_admin)])


@router.get("", response_model=PagedResponse[StateOut])
def list_states(params: ListParams = Depends(list_params), db: Session = Depends(get_db)):
    """A to Z. `search` looks in the name and slug."""
    states, pagination = state_service.list_states(db, params.page, params.limit, params.search, params.status)
    return PagedResponse(message="States.", data=[StateOut.of(state) for state in states], pagination=pagination)


@router.get("/active", response_model=ApiResponse[list[Option]])
def active_states(db: Session = Depends(get_db)):
    """Active states only, as {id, name}, for dropdowns."""
    return ApiResponse(message="Active states.", data=[Option(id=s.id, name=s.name) for s in state_service.active_states(db)])


@router.get("/{state_id}", response_model=ApiResponse[StateOut])
def get_state(state_id: int, db: Session = Depends(get_db)):
    return ApiResponse(message="State.", data=StateOut.of(state_service.get_state(db, state_id)))


@router.post("", response_model=ApiResponse[StateOut], status_code=status.HTTP_201_CREATED)
def create_state(data: StateInput, db: Session = Depends(get_db)):
    """Leave `slug` out to make it from the name."""
    state = state_service.create_state(db, data)
    return ApiResponse(message=f'State "{state.name}" added.', data=StateOut.of(state))


@router.put("/{state_id}", response_model=ApiResponse[StateOut])
def update_state(state_id: int, data: StateInput, db: Session = Depends(get_db)):
    state = state_service.update_state(db, state_id, data)
    return ApiResponse(message=f'State "{state.name}" saved.', data=StateOut.of(state))


@router.patch("/{state_id}/status", response_model=ApiResponse[StateOut])
def set_status(state_id: int, data: StatusInput, db: Session = Depends(get_db)):
    state = state_service.set_status(db, state_id, data.status)
    return ApiResponse(message=f'State "{state.name}" is now {"active" if state.status else "inactive"}.', data=StateOut.of(state))
