"""Sample data for the Admin Panel. Safe to run again: anything that already exists is skipped, never changed.

    python seed.py

Users are matched by email or mobile, states and categories by name or slug, cities by name within their
state (or slug), sub categories by name within their category (or slug). Passwords are stored hashed.
These are sample passwords for a development database: change them before using it for anything real.
"""

import sys

from sqlalchemy import func, or_, select
from sqlalchemy.orm import Session

from app.core.database import SessionLocal
from app.core.security import hash_password
from app.models import Category, City, State, SubCategory, User
from app.schemas.common import slugify
from app.services.user_service import _username_for

USERS = [
    # name, email, mobile, password, role, status
    # Super Admins and Admins have the same rights.
    ("Super Admin", "admin@bharatpulse.com", "9876543210", "Admin@123", "superadmin", 1),
    ("Rahul Sharma", "rahul@bharatpulse.com", "9876543211", "Rahul@123", "admin", 1),
    ("Priya Verma", "priya@bharatpulse.com", "9876543212", "Priya@123", "admin", 1),
    ("Inactive User", "inactive@bharatpulse.com", "9876543213", "Test@123", "admin", 0),
]

CITIES = {
    "Maharashtra": ["Mumbai", "Pune", "Nagpur"],
    "Karnataka": ["Bengaluru", "Mysuru", "Hubballi"],
    "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai"],
    "Telangana": ["Hyderabad", "Warangal", "Nizamabad"],
    "Delhi": ["New Delhi", "Dwarka", "Rohini"],
}

CATEGORIES = [
    # name, slug, icon, colour, description, sub categories
    ("Fuel & Gas", "fuel-prices", "LocalGasStation", "orange", "Daily petrol, diesel and gas prices.", ["Petrol", "Diesel", "CNG"]),
    ("Gold & Silver", "gold-silver", "WorkspacePremium", "amber", "Gold and silver rates.", ["Gold", "Silver", "Platinum"]),
    ("Vegetables", "vegetable-prices", "Grass", "teal", "Vegetable market prices.", ["Tomato", "Onion", "Potato"]),
    ("Grocery", "grocery-rice", "ShoppingBasket", "green", "Grocery prices.", ["Rice", "Dal", "Sugar"]),
]


class Counts:
    def __init__(self) -> None:
        self.added: dict[str, int] = {}
        self.skipped: dict[str, int] = {}

    def add(self, what: str) -> None:
        self.added[what] = self.added.get(what, 0) + 1

    def skip(self, what: str) -> None:
        self.skipped[what] = self.skipped.get(what, 0) + 1


def seed_users(db: Session, counts: Counts) -> None:
    for name, email, mobile, password, role, status in USERS:
        if db.scalars(select(User).where(or_(func.lower(User.email) == email, User.phone == mobile))).first():
            counts.skip("users")
            continue
        db.add(
            User(
                full_name=name,
                email=email,
                phone=mobile,
                username=_username_for(db, email),
                password_hash=hash_password(password),
                role=role,
                status=status,
            )
        )
        db.flush()
        counts.add("users")


def seed_states_and_cities(db: Session, counts: Counts) -> None:
    for state_name, city_names in CITIES.items():
        slug = slugify(state_name)
        state = db.scalars(select(State).where(or_(func.lower(State.name) == state_name.lower(), State.slug == slug))).first()
        if state:
            counts.skip("states")
        else:
            state = State(name=state_name, slug=slug, status=1)
            db.add(state)
            db.flush()
            counts.add("states")
        for city_name in city_names:
            city_slug = slugify(city_name)
            taken = db.scalars(
                select(City).where(
                    or_(
                        (City.state_id == state.id) & (func.lower(City.name) == city_name.lower()),
                        City.slug == city_slug,
                    )
                )
            ).first()
            if taken:
                counts.skip("cities")
                continue
            db.add(City(state_id=state.id, name=city_name, slug=city_slug, status=1))
            db.flush()
            counts.add("cities")


def seed_categories(db: Session, counts: Counts) -> None:
    for name, slug, icon, color, description, sub_names in CATEGORIES:
        category = db.scalars(
            select(Category).where(or_(func.lower(Category.name) == name.lower(), Category.slug == slug))
        ).first()
        if category:
            counts.skip("categories")
        else:
            category = Category(
                name=name, slug=slug, icon=icon, color=color, description=description,
                has_subcategories="Y", show_graph="N", status=1,
            )
            db.add(category)
            db.flush()
            counts.add("categories")
        for sub_name in sub_names:
            sub_slug = slugify(f"{category.slug}-{sub_name}")
            taken = db.scalars(
                select(SubCategory).where(
                    or_(
                        (SubCategory.category_id == category.id) & (func.lower(SubCategory.name) == sub_name.lower()),
                        SubCategory.slug == sub_slug,
                    )
                )
            ).first()
            if taken:
                counts.skip("sub categories")
                continue
            db.add(SubCategory(category_id=category.id, name=sub_name, slug=sub_slug, status=1))
            db.flush()
            counts.add("sub categories")


def main() -> int:
    counts = Counts()
    with SessionLocal() as db:
        try:
            seed_users(db, counts)
            seed_states_and_cities(db, counts)
            seed_categories(db, counts)
            db.commit()
        except Exception:
            db.rollback()
            raise
    for what in ("users", "states", "cities", "categories", "sub categories"):
        print(f"{what:15} added {counts.added.get(what, 0):3}   already there {counts.skipped.get(what, 0):3}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
