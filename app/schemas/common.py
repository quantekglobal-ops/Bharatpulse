"""The response envelope every endpoint uses, and the checks the record schemas share."""

import re
from datetime import datetime
from typing import Annotated, Generic, Literal, TypeVar

from pydantic import AfterValidator, BaseModel, BeforeValidator, Field

T = TypeVar("T")

# 1 active, 0 inactive: inactive records are kept but hidden from the app.
Status = Literal[0, 1]

SLUG_PATTERN = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
# The database's name and slug columns are VARCHAR(50).
MAX_NAME = 50
MAX_SLUG = 50


class Pagination(BaseModel):
    page: int
    limit: int
    total: int


class ApiResponse(BaseModel, Generic[T]):
    success: bool = True
    message: str
    data: T


class PagedResponse(ApiResponse[list[T]], Generic[T]):
    pagination: Pagination


class StatusInput(BaseModel):
    status: Status


class Option(BaseModel):
    """For dropdowns."""

    id: int
    name: str


class Timestamps(BaseModel):
    created_at: datetime
    updated_at: datetime


def _clean_name(value: str) -> str:
    value = " ".join(value.split())
    if not value:
        raise ValueError("Enter a name")
    return value


def _blank_is_none(value: object) -> object:
    return None if isinstance(value, str) and not value.strip() else value


def _check_slug(value: str | None) -> str | None:
    if value is None:
        return None
    value = value.strip()
    if not SLUG_PATTERN.match(value):
        raise ValueError('Use lower case letters, digits and single dashes, like "tamil-nadu"')
    return value


Name = Annotated[str, Field(min_length=1, max_length=MAX_NAME), AfterValidator(_clean_name)]
# Optional: left out, it is made from the name.
OptionalSlug = Annotated[str | None, BeforeValidator(_blank_is_none), Field(max_length=MAX_SLUG), AfterValidator(_check_slug)]


def slugify(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")[:MAX_SLUG].strip("-")
