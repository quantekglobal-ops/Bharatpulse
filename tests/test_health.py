def test_health(client):
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["success"] is True



def test_unexpected_error_is_a_plain_500_with_cors(client, admin, monkeypatch):
    """A crash answers a plain 500 the Admin Panel can read: CORS headers, no internal details."""
    from app.services import state_service
    from tests.conftest import API

    def broken(*args, **kwargs):
        raise RuntimeError("boom: internal detail")

    monkeypatch.setattr(state_service, "list_states", broken)
    _, headers = admin
    response = client.get(f"{API}/states", headers={**headers, "Origin": "http://localhost:3000"})
    assert response.status_code == 500
    assert response.headers.get("access-control-allow-origin") == "http://localhost:3000"
    assert response.json() == {"success": False, "message": "Something went wrong on the server. Please try again."}
    assert "boom" not in response.text
