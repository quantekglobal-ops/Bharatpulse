"""Request and response shapes for states."""

from pydantic import BaseModel

from app.models.state import State
from app.schemas.common import Name, OptionalSlug, Status, Timestamps


class StateInput(BaseModel):
    name: Name
    slug: OptionalSlug = None
    status: Status = 1


class StateOut(Timestamps):
    id: int
    name: str
    slug: str
    status: Status

    @classmethod
    def of(cls, state: State) -> "StateOut":
        return cls(
            id=state.id, name=state.name, slug=state.slug, status=state.status,
            created_at=state.created_on, updated_at=state.updated_on,
        )
