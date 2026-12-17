from tests.conftest import API, unique


def test_category_crud_and_status(client, admin):
    _, headers = admin
    name = unique("Category")
    created = client.post(f"{API}/categories", headers=headers, json={"name": name, "icon": "Category", "color": "teal", "description": " Test "})
    assert created.status_code == 201
    category = created.json()["data"]
    assert category["has_subcategories"] is True and category["show_graph"] is False and category["description"] == "Test"
    saved = client.put(
        f"{API}/categories/{category['id']}",
        headers=headers,
        json={**{k: category[k] for k in ("name", "slug", "icon", "color", "description", "status")}, "has_subcategories": False, "show_graph": True},
    )
    assert saved.status_code == 200
    assert saved.json()["data"]["has_subcategories"] is False and saved.json()["data"]["show_graph"] is True
    off = client.patch(f"{API}/categories/{category['id']}/status", headers=headers, json={"status": 0})
    assert off.json()["data"]["status"] == 0
    active = [c["id"] for c in client.get(f"{API}/categories/active", headers=headers).json()["data"]]
    assert category["id"] not in active
    assert client.delete(f"{API}/categories/{category['id']}", headers=headers).status_code == 405


def test_category_duplicates_and_validation(client, admin):
    _, headers = admin
    assert client.post(f"{API}/categories", headers=headers, json={"name": "grocery"}).status_code == 409
    assert client.post(f"{API}/categories", headers=headers, json={"name": unique("C"), "icon": "bad icon!"}).status_code == 422
    assert client.post(f"{API}/categories", headers=headers, json={"name": "x" * 51}).status_code == 422


def test_subcategory_crud_with_category_check(client, admin):
    _, headers = admin
    category = client.post(f"{API}/categories", headers=headers, json={"name": unique("Category")}).json()["data"]
    missing = client.post(f"{API}/subcategories", headers=headers, json={"category_id": 99999999, "name": "X"})
    assert missing.status_code == 400
    created = client.post(f"{API}/subcategories", headers=headers, json={"category_id": category["id"], "name": "Premium Petrol"})
    assert created.status_code == 201
    sub = created.json()["data"]
    assert sub["category_name"] == category["name"]
    assert sub["slug"] == f"{category['slug']}-premium-petrol"
    assert client.post(f"{API}/subcategories", headers=headers, json={"category_id": category["id"], "name": "premium petrol", "slug": "other-slug-x"}).status_code == 409
    listed = client.get(f"{API}/subcategories", headers=headers, params={"category_id": category["id"]}).json()
    assert [s["id"] for s in listed["data"]] == [sub["id"]]
    saved = client.put(f"{API}/subcategories/{sub['id']}", headers=headers, json={"category_id": category["id"], "name": "Speed Petrol", "slug": sub["slug"], "status": 1})
    assert saved.status_code == 200 and saved.json()["data"]["name"] == "Speed Petrol"
    off = client.patch(f"{API}/subcategories/{sub['id']}/status", headers=headers, json={"status": 0})
    assert off.json()["data"]["status"] == 0
    assert client.delete(f"{API}/subcategories/{sub['id']}", headers=headers).status_code == 405


def test_unknown_route_and_record(client, admin):
    _, headers = admin
    assert client.get(f"{API}/categories/99999999", headers=headers).json() == {"success": False, "message": "This category does not exist."}
    assert client.get(f"{API}/nothing-here", headers=headers).json()["success"] is False
