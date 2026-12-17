from datetime import UTC, datetime, timedelta

import jwt

from app.core.config import settings
from tests.conftest import API, PASSWORD


def login(client, email, password=PASSWORD):
    return client.post(f"{API}/auth/login", json={"email": email, "password": password})


def test_login_gives_a_token_and_the_user(client, admin):
    user, _ = admin
    response = login(client, user.email.upper())
    assert response.status_code == 200
    body = response.json()
    assert body["success"] is True
    data = body["data"]
    assert data["token_type"] == "bearer"
    assert data["expires_in"] == settings.jwt_expire_minutes * 60
    assert data["user"]["email"] == user.email
    assert "password" not in str(data["user"]).lower()
    me = client.get(f"{API}/auth/me", headers={"Authorization": f"Bearer {data['access_token']}"})
    assert me.status_code == 200
    assert me.json()["data"]["id"] == user.id


def test_wrong_password_and_unknown_email_look_the_same(client, admin):
    user, _ = admin
    wrong = login(client, user.email, "Wrong@1234")
    unknown = login(client, "nobody@example.com")
    assert wrong.status_code == unknown.status_code == 401
    assert wrong.json() == unknown.json() == {"success": False, "message": "Incorrect email or password."}


def test_inactive_user_cannot_sign_in(client, make_user):
    user, _ = make_user(status=0)
    response = login(client, user.email)
    assert response.status_code == 403
    assert response.json()["success"] is False


def test_bad_email_is_a_validation_error(client):
    response = client.post(f"{API}/auth/login", json={"email": "not-an-email", "password": "x"})
    assert response.status_code == 422
    assert response.json()["success"] is False
    assert response.json()["message"].startswith("email:")


def test_repeated_failures_lock_the_email(client, admin):
    user, _ = admin
    for _ in range(settings.login_max_failures):
        login(client, user.email, "Wrong@1234")
    locked = login(client, user.email)
    assert locked.status_code == 429
    assert "Retry-After" in locked.headers


def test_missing_token(client):
    response = client.get(f"{API}/states")
    assert response.status_code == 401
    assert response.json()["success"] is False


def test_invalid_token(client):
    response = client.get(f"{API}/states", headers={"Authorization": "Bearer not.a.token"})
    assert response.status_code == 401
    assert response.json()["message"] == "Invalid token. Please sign in again."


def test_token_signed_with_another_secret(client, admin):
    user, _ = admin
    forged = jwt.encode({"sub": str(user.id), "iat": datetime.now(UTC), "exp": datetime.now(UTC) + timedelta(hours=1)}, "x" * 40, algorithm="HS256")
    response = client.get(f"{API}/states", headers={"Authorization": f"Bearer {forged}"})
    assert response.status_code == 401


def test_expired_token(client, admin):
    user, _ = admin
    past = datetime.now(UTC) - timedelta(hours=2)
    expired = jwt.encode({"sub": str(user.id), "iat": past, "exp": past + timedelta(hours=1)}, settings.jwt_secret, algorithm="HS256")
    response = client.get(f"{API}/states", headers={"Authorization": f"Bearer {expired}"})
    assert response.status_code == 401
    assert response.json()["message"] == "Your session has expired. Please sign in again."


def test_token_stops_working_when_user_is_switched_off(client, db, admin):
    user, headers = admin
    assert client.get(f"{API}/states", headers=headers).status_code == 200
    user.status = 0
    db.commit()
    response = client.get(f"{API}/states", headers=headers)
    assert response.status_code == 401
    assert "inactive" in response.json()["message"]


def test_token_stops_working_after_a_password_change(client, admin, make_user):
    _, admin_headers = admin
    user, headers = make_user()
    saved = client.put(
        f"{API}/users/{user.id}",
        headers=admin_headers,
        json={"name": user.full_name, "email": user.email, "mobile": user.phone, "status": 1, "password": "Another@123"},
    )
    assert saved.status_code == 200
    assert client.get(f"{API}/states", headers=headers).status_code == 401
