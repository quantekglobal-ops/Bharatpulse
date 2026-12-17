"""Request and response shapes for cities."""

from pydantic import BaseModel, Field

from app.models.city import City
from app.schemas.common import Name, OptionalSlug, Status, Timestamps


class CityInput(BaseModel):
    state_id: int = Field(gt=0)
    name: Name
    slug: OptionalSlug = None
    status: Status = 1


class CityOut(Timestamps):
    id: int
    state_id: int
    state_name: str
    # Whether the city's state is active: the city is hidden from the app with it.
    state_status: Status
    name: str
    slug: str
    status: Status

    @classmethod
    def of(cls, city: City) -> "CityOut":
        return cls(
            id=city.id, state_id=city.state_id, state_name=city.state.name, state_status=city.state.status,
            name=city.name, slug=city.slug, status=city.status,
            created_at=city.created_on, updated_at=city.updated_on,
        )
