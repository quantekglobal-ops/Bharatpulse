from tests.conftest import API, PASSWORD, unique


def body(**changes):
    data = {"name": "Asha Rao", "email": "asha.rao.test@example.com", "mobile": "9123456780", "status": 1, "password": "Asha@1234"}
    return {**data, **changes}


def test_superadmin_and_admin_are_the_roles(client, admin):
    _, headers = admin
    created = client.post(f"{API}/users", headers=headers, json=body())
    assert created.status_code == 201 and created.json()["data"]["role"] == "admin"
    super_admin = client.post(f"{API}/users", headers=headers, json=body(email="sa.x@example.com", mobile="9123456782", role="superadmin"))
    assert super_admin.status_code == 201 and super_admin.json()["data"]["role"] == "superadmin"
    for old_role in ("editor", "user"):
        response = client.post(f"{API}/users", headers=headers, json=body(email=f"{old_role}.x@example.com", mobile="9123456781", role=old_role))
        assert response.status_code == 422, old_role


def test_admins_have_the_same_rights(client, make_user):
    _, headers = make_user(role="admin")
    assert client.get(f"{API}/users", headers=headers).status_code == 200
    assert client.post(f"{API}/users", headers=headers, json=body()).status_code == 201


def test_other_roles_are_refused(client, db, admin):
    """Only reachable if a row were changed by hand: the column holds only 'superadmin'."""
    user, headers = admin
    user.role = "someone"  # never saved: checked in memory by the same request's session
    response = client.get(f"{API}/users", headers=headers)
    assert response.status_code == 403
    assert response.json() == {"success": False, "message": "Only Super Admins and Admins can do this."}


def test_create_hashes_the_password_and_never_returns_it(client, db, admin):
    _, headers = admin
    response = client.post(f"{API}/users", headers=headers, json=body())
    assert response.status_code == 201
    data = response.json()["data"]
    assert data["mobile"] == "9123456780" and data["status"] == 1
    assert "password" not in str(data).lower()
    from app.models.user import User

    stored = db.get(User, data["id"])
    assert stored.password_hash.startswith("$2") and "Asha@1234" not in stored.password_hash
    signed_in = client.post(f"{API}/auth/login", json={"email": "asha.rao.test@example.com", "password": "Asha@1234"})
    assert signed_in.status_code == 200


def test_create_needs_a_password(client, admin):
    _, headers = admin
    response = client.post(f"{API}/users", headers=headers, json=body(password=""))
    assert response.status_code == 422


def test_validation(client, admin):
    _, headers = admin
    for bad in (body(email="nope"), body(mobile="12345"), body(mobile="98765432101"), body(name=""), body(password="short")):
        response = client.post(f"{API}/users", headers=headers, json=bad)
        assert response.status_code == 422, bad
        assert response.json()["success"] is False


def test_duplicates_are_409(client, admin):
    user, headers = admin
    assert client.post(f"{API}/users", headers=headers, json=body(email=user.email.upper())).status_code == 409
    assert client.post(f"{API}/users", headers=headers, json=body(mobile=user.phone)).status_code == 409


def test_list_search_status_and_pages(client, admin, make_user):
    _, headers = admin
    off, _ = make_user(status=0)
    found = client.get(f"{API}/users", headers=headers, params={"search": off.email, "status": 0})
    assert found.status_code == 200
    payload = found.json()
    assert [u["id"] for u in payload["data"]] == [off.id]
    assert payload["pagination"] == {"page": 1, "limit": 20, "total": 1}
    paged = client.get(f"{API}/users", headers=headers, params={"page": 1, "limit": 1}).json()
    assert len(paged["data"]) == 1 and paged["pagination"]["total"] >= 2
    assert client.get(f"{API}/users", headers=headers, params={"limit": 500}).status_code == 422


def test_update_keeps_the_password_when_left_out(client, admin):
    _, headers = admin
    created = client.post(f"{API}/users", headers=headers, json=body()).json()["data"]
    saved = client.put(f"{API}/users/{created['id']}", headers=headers, json=body(name="Asha R", password=None))
    assert saved.status_code == 200 and saved.json()["data"]["name"] == "Asha R"
    assert client.post(f"{API}/auth/login", json={"email": "asha.rao.test@example.com", "password": "Asha@1234"}).status_code == 200


def test_status_and_delete(client, admin, make_user):
    _, headers = admin
    other, _ = make_user()
    off = client.patch(f"{API}/users/{other.id}/status", headers=headers, json={"status": 0})
    assert off.status_code == 200 and off.json()["data"]["status"] == 0
    assert client.patch(f"{API}/users/{other.id}/status", headers=headers, json={"status": 5}).status_code == 422
    gone = client.delete(f"{API}/users/{other.id}", headers=headers)
    assert gone.status_code == 200 and gone.json()["success"] is True
    assert client.get(f"{API}/users/{other.id}", headers=headers).status_code == 404


def test_admin_cannot_lock_themselves_out(client, admin):
    me, headers = admin
    assert client.delete(f"{API}/users/{me.id}", headers=headers).status_code == 409
    assert client.patch(f"{API}/users/{me.id}/status", headers=headers, json={"status": 0}).status_code == 409
    switch_off = body(name=me.full_name, email=me.email, mobile=me.phone, status=0, password=None)
    assert client.put(f"{API}/users/{me.id}", headers=headers, json=switch_off).status_code == 409


def test_unknown_user_is_404(client, admin):
    _, headers = admin
    response = client.get(f"{API}/users/999999999", headers=headers)
    assert response.status_code == 404
    assert response.json() == {"success": False, "message": "This user does not exist."}
