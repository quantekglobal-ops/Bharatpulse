"""Query parameters the list endpoints share."""

from dataclasses import dataclass

from fastapi import Query

from app.services.common import DEFAULT_LIMIT, MAX_LIMIT


@dataclass
class ListParams:
    page: int
    limit: int
    search: str | None
    status: int | None


def list_params(
    page: int = Query(1, ge=1, description="Page number, from 1"),
    limit: int = Query(DEFAULT_LIMIT, ge=1, le=MAX_LIMIT, description=f"Rows per page, at most {MAX_LIMIT}"),
    search: str | None = Query(None, max_length=100, description="Text to look for"),
    status: int | None = Query(None, ge=0, le=1, description="1 active, 0 inactive; leave out for both"),
) -> ListParams:
    return ListParams(page=page, limit=limit, search=search, status=status)
