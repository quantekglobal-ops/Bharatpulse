"""Users: /api/v1/users. Super Admins and Admins only."""

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import require_admin
from app.models.user import User
from app.routers.params import ListParams, list_params
from app.schemas.common import ApiResponse, PagedResponse, StatusInput
from app.schemas.user import UserInput, UserOut
from app.services import user_service

router = APIRouter(prefix="/users", tags=["Users"], dependencies=[Depends(require_admin)])


@router.get("", response_model=PagedResponse[UserOut])
def list_users(params: ListParams = Depends(list_params), db: Session = Depends(get_db)):
    """Newest first. `search` looks in the name, email and mobile number."""
    users, pagination = user_service.list_users(db, params.page, params.limit, params.search, params.status)
    return PagedResponse(message="Users.", data=[UserOut.of(user) for user in users], pagination=pagination)


@router.get("/{user_id}", response_model=ApiResponse[UserOut])
def get_user(user_id: int, db: Session = Depends(get_db)):
    return ApiResponse(message="User.", data=UserOut.of(user_service.get_user(db, user_id)))


@router.post("", response_model=ApiResponse[UserOut], status_code=status.HTTP_201_CREATED)
def create_user(data: UserInput, db: Session = Depends(get_db)):
    """A password is required. It is stored hashed and never returned."""
    user = user_service.create_user(db, data)
    return ApiResponse(message=f'User "{user.full_name}" added.', data=UserOut.of(user))


@router.put("/{user_id}", response_model=ApiResponse[UserOut])
def update_user(user_id: int, data: UserInput, db: Session = Depends(get_db), current: User = Depends(require_admin)):
    """Leave `password` out to keep the current one. A new password ends the user's other sessions."""
    user = user_service.update_user(db, current, user_id, data)
    return ApiResponse(message=f'User "{user.full_name}" saved.', data=UserOut.of(user))


@router.patch("/{user_id}/status", response_model=ApiResponse[UserOut])
def set_status(user_id: int, data: StatusInput, db: Session = Depends(get_db), current: User = Depends(require_admin)):
    """Switched off (0), a user cannot sign in and their token stops working at once."""
    user = user_service.set_status(db, current, user_id, data.status)
    return ApiResponse(message=f'User "{user.full_name}" is now {"active" if user.is_active else "inactive"}.', data=UserOut.of(user))


@router.delete("/{user_id}", response_model=ApiResponse[None])
def delete_user(user_id: int, db: Session = Depends(get_db), current: User = Depends(require_admin)):
    """Deletes for good. You cannot delete your own account."""
    user_service.delete_user(db, current, user_id)
    return ApiResponse(message="User deleted.", data=None)
