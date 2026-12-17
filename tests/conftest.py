"""Tests that touch the database run inside a transaction that is rolled back, so they leave no rows behind."""

import uuid

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.exc import OperationalError
from sqlalchemy.orm import Session

from app.core.database import engine, get_db
from app.core.login_throttle import login_throttle
from app.core.security import create_access_token, hash_password
from app.main import app
from app.models.user import User

API = "/api/v1"
PASSWORD = "Secret@123"


@pytest.fixture
def db():
    try:
        connection = engine.connect()
    except OperationalError:
        pytest.skip("MySQL is not reachable")
    transaction = connection.begin()
    session = Session(bind=connection, join_transaction_mode="create_savepoint", expire_on_commit=False)
    try:
        yield session
    finally:
        session.close()
        transaction.rollback()
        connection.close()


@pytest.fixture
def client(db):
    app.dependency_overrides[get_db] = lambda: db
    login_throttle._failures.clear()
    try:
        yield TestClient(app)
    finally:
        app.dependency_overrides.clear()
        login_throttle._failures.clear()


@pytest.fixture
def make_user(db):
    """Adds a user with PASSWORD and gives it with headers carrying its token."""

    def make(status: int = 1, role: str = "superadmin") -> tuple[User, dict[str, str]]:
        tag = uuid.uuid4().hex[:10]
        user = User(
            full_name="Test Super Admin",
            email=f"test-{tag}@example.com",
            phone=f"9{int(tag, 16) % 10**9:09d}",
            username=f"test-{tag}",
            password_hash=hash_password(PASSWORD),
            role=role,
            status=status,
        )
        db.add(user)
        db.commit()
        token, _ = create_access_token(user)
        return user, {"Authorization": f"Bearer {token}"}

    return make


@pytest.fixture
def admin(make_user):
    """A signed-in Super Admin, the only role."""
    return make_user()


def unique(prefix: str) -> str:
    return f"{prefix} {uuid.uuid4().hex[:8]}"
