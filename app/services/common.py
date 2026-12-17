"""Helpers the record services share: paging, searching, errors and saving."""

from collections.abc import Sequence
from typing import Any, TypeVar

from fastapi import HTTPException, status
from sqlalchemy import Select, func, or_, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import InstrumentedAttribute, Session

from app.schemas.common import Pagination

T = TypeVar("T")

DEFAULT_LIMIT = 20
MAX_LIMIT = 100


def not_found(what: str) -> HTTPException:
    return HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"This {what} does not exist.")


def conflict(message: str) -> HTTPException:
    return HTTPException(status_code=status.HTTP_409_CONFLICT, detail=message)


def bad_request(message: str) -> HTTPException:
    return HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=message)


def matching(stmt: Select, search: str | None, columns: Sequence[InstrumentedAttribute]) -> Select:
    """Rows where any of the columns contains the search text (case-insensitive)."""
    text = (search or "").strip()
    if not text:
        return stmt
    escaped = text.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")
    pattern = f"%{escaped.lower()}%"
    return stmt.where(or_(*(func.lower(column).like(pattern, escape="\\") for column in columns)))


def paginate(db: Session, stmt: Select, page: int, limit: int) -> tuple[list[Any], Pagination]:
    total = db.scalar(select(func.count()).select_from(stmt.order_by(None).subquery())) or 0
    rows = list(db.scalars(stmt.limit(limit).offset((page - 1) * limit)).unique())
    return rows, Pagination(page=page, limit=limit, total=total)


def exists(db: Session, stmt: Select) -> bool:
    return db.scalars(stmt.limit(1)).first() is not None


def commit(db: Session, duplicate_message: str) -> None:
    """Saves. A unique key the checks before could not see (a save in the meantime) becomes a 409."""
    try:
        db.commit()
    except IntegrityError as error:
        db.rollback()
        raise conflict(duplicate_message) from error
