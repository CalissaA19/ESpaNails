"""Backend tests for E Spa Nails API"""
import os
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://beautiful-nails-co.preview.emergentagent.com').rstrip('/')
ADMIN_TOKEN = "espa-admin-2025"
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Health ----------
class TestHealth:
    def test_root(self, session):
        r = session.get(f"{API}/")
        assert r.status_code == 200
        data = r.json()
        assert data.get("status") == "ok"


# ---------- Bookings ----------
class TestBookings:
    def test_create_booking_success(self, session):
        payload = {
            "name": "TEST_Jane Doe",
            "phone": "5209088558",
            "service": "Classic Manicure",
            "email": "TEST_jane@example.com",
            "notes": "TEST note",
        }
        r = session.post(f"{API}/bookings", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["name"] == payload["name"]
        assert data["phone"] == payload["phone"]
        assert data["service"] == payload["service"]
        assert "id" in data and isinstance(data["id"], str)
        assert "created_at" in data and isinstance(data["created_at"], str)
        # Persistence: verify via admin endpoint
        admin = session.get(
            f"{API}/admin/bookings",
            headers={"X-Admin-Token": ADMIN_TOKEN},
        )
        assert admin.status_code == 200
        ids = [b["id"] for b in admin.json()]
        assert data["id"] in ids

    def test_create_booking_missing_required(self, session):
        # Missing service
        r = session.post(f"{API}/bookings", json={"name": "X", "phone": "1234567"})
        assert r.status_code == 422
        # Missing phone
        r = session.post(f"{API}/bookings", json={"name": "X", "service": "Manicure"})
        assert r.status_code == 422
        # Missing name
        r = session.post(f"{API}/bookings", json={"phone": "12345", "service": "Manicure"})
        assert r.status_code == 422

    def test_create_booking_empty_strings(self, session):
        r = session.post(f"{API}/bookings", json={"name": "", "phone": "", "service": ""})
        assert r.status_code == 422


# ---------- VIP Signups ----------
class TestVIPSignups:
    def test_create_vip_with_phone(self, session):
        r = session.post(f"{API}/vip-signups", json={"phone": "5209088558", "name": "TEST_VIP1"})
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["phone"] == "5209088558"
        assert "id" in data and "created_at" in data
        assert data.get("source") == "vip_section"

    def test_create_vip_with_email(self, session):
        r = session.post(f"{API}/vip-signups", json={"email": "TEST_vip@example.com", "source": "exit_intent"})
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["email"] == "TEST_vip@example.com"
        assert data["source"] == "exit_intent"

    def test_create_vip_missing_both(self, session):
        r = session.post(f"{API}/vip-signups", json={"name": "TEST_only"})
        assert r.status_code == 400
        assert "phone" in r.text.lower() or "email" in r.text.lower()


# ---------- Admin Auth ----------
class TestAdmin:
    def test_bookings_requires_token(self, session):
        r = session.get(f"{API}/admin/bookings")
        assert r.status_code == 401

    def test_vip_requires_token(self, session):
        r = session.get(f"{API}/admin/vip-signups")
        assert r.status_code == 401

    def test_stats_requires_token(self, session):
        r = session.get(f"{API}/admin/stats")
        assert r.status_code == 401

    def test_bookings_wrong_token(self, session):
        r = session.get(f"{API}/admin/bookings", headers={"X-Admin-Token": "wrong"})
        assert r.status_code == 401

    def test_bookings_with_token(self, session):
        r = session.get(f"{API}/admin/bookings", headers={"X-Admin-Token": ADMIN_TOKEN})
        assert r.status_code == 200
        assert isinstance(r.json(), list)

    def test_vip_with_token(self, session):
        r = session.get(f"{API}/admin/vip-signups", headers={"X-Admin-Token": ADMIN_TOKEN})
        assert r.status_code == 200
        assert isinstance(r.json(), list)

    def test_stats_with_token(self, session):
        r = session.get(f"{API}/admin/stats", headers={"X-Admin-Token": ADMIN_TOKEN})
        assert r.status_code == 200
        data = r.json()
        assert "bookings" in data and "vip_signups" in data
        assert isinstance(data["bookings"], int)
        assert isinstance(data["vip_signups"], int)
