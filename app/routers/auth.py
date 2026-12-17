"""Sign-in: /api/v1/auth"""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import require_admin
from app.models.user import User
from app.schemas.auth import LoginData, LoginRequest
from app.schemas.common import ApiResponse
from app.schemas.user import UserOut
from app.services import auth_service

router = APIRouter(prefix="/auth", tags=["Auth"])


@router.post("/login", response_model=ApiResponse[LoginData])
def login(data: LoginRequest, db: Session = Depends(get_db)):
    """Public. Email and password in; an access token out. Send it on every other request as
    `Authorization: Bearer <access_token>`. Inactive users are refused (403); 5 wrong passwords lock the
    email for 15 minutes (429)."""
    return ApiResponse(message="Signed in.", data=auth_service.login(db, str(data.email), data.password))


@router.get("/me", response_model=ApiResponse[UserOut])
def me(user: User = Depends(require_admin)):
    """The signed-in user."""
    return ApiResponse(message="The signed-in user.", data=UserOut.of(user))
