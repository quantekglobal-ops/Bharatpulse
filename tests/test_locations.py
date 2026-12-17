from tests.conftest import API, unique


def new_state(client, headers, **changes):
    return client.post(f"{API}/states", headers=headers, json={"name": unique("State"), **changes})


def test_state_crud_and_status(client, admin):
    _, headers = admin
    created = new_state(client, headers)
    assert created.status_code == 201
    state = created.json()["data"]
    assert state["slug"].startswith("state-") and state["status"] == 1
    saved = client.put(f"{API}/states/{state['id']}", headers=headers, json={"name": state["name"] + " X", "slug": state["slug"], "status": 1})
    assert saved.status_code == 200 and saved.json()["data"]["name"].endswith(" X")
    off = client.patch(f"{API}/states/{state['id']}/status", headers=headers, json={"status": 0})
    assert off.json()["data"]["status"] == 0
    active_ids = [s["id"] for s in client.get(f"{API}/states/active", headers=headers).json()["data"]]
    assert state["id"] not in active_ids
    assert client.get(f"{API}/states/{state['id']}", headers=headers).status_code == 200


def test_states_have_no_delete(client, admin):
    _, headers = admin
    assert client.delete(f"{API}/states/1", headers=headers).status_code == 405


def test_state_duplicates_and_validation(client, admin):
    _, headers = admin
    assert new_state(client, headers, name="telangana").status_code == 409
    assert new_state(client, headers, slug="telangana").status_code == 409
    assert new_state(client, headers, slug="Not A Slug").status_code == 422
    assert client.post(f"{API}/states", headers=headers, json={"name": "   "}).status_code == 422


def test_list_filters(client, admin):
    _, headers = admin
    page = client.get(f"{API}/states", headers=headers, params={"search": "tela", "status": 1}).json()
    assert [s["name"] for s in page["data"]] == ["Telangana"]
    assert page["pagination"]["total"] == 1


def test_city_crud_with_state_check(client, admin):
    _, headers = admin
    state = new_state(client, headers).json()["data"]
    missing = client.post(f"{API}/cities", headers=headers, json={"state_id": 99999999, "name": "Nowhere"})
    assert missing.status_code == 400
    created = client.post(f"{API}/cities", headers=headers, json={"state_id": state["id"], "name": unique("Town")})
    assert created.status_code == 201
    city = created.json()["data"]
    assert city["state_name"] == state["name"]
    again = client.post(f"{API}/cities", headers=headers, json={"state_id": state["id"], "name": city["name"].upper(), "slug": unique("t").replace(" ", "-")})
    assert again.status_code == 409
    other = new_state(client, headers).json()["data"]
    moved = client.put(f"{API}/cities/{city['id']}", headers=headers, json={"state_id": other["id"], "name": city["name"], "slug": city["slug"], "status": 1})
    assert moved.status_code == 200 and moved.json()["data"]["state_name"] == other["name"]
    listed = client.get(f"{API}/cities", headers=headers, params={"state_id": other["id"]}).json()
    assert [c["id"] for c in listed["data"]] == [city["id"]]
    off = client.patch(f"{API}/cities/{city['id']}/status", headers=headers, json={"status": 0})
    assert off.json()["data"]["status"] == 0
    assert client.delete(f"{API}/cities/{city['id']}", headers=headers).status_code == 405
