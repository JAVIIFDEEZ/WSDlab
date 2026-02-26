import pytest
from fastapi.testclient import TestClient


def test_register_new_user(client):
    """Test registering a new user."""
    response = client.post(
        "/auth/register",
        json={
            "username": "newuser",
            "email": "newuser@example.com",
            "password": "newpassword123",
            "full_name": "New User",
        },
    )
    assert response.status_code == 201
    data = response.json()
    assert data["username"] == "newuser"
    assert data["email"] == "newuser@example.com"
    assert "hashed_password" not in data


def test_login_correct_credentials(client, test_user):
    """Test login with correct credentials."""
    response = client.post(
        "/auth/login",
        data={"username": "testuser", "password": "testpassword"},
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"


def test_login_wrong_credentials(client, test_user):
    """Test login with wrong credentials returns 401."""
    response = client.post(
        "/auth/login",
        data={"username": "testuser", "password": "wrongpassword"},
    )
    assert response.status_code == 401


def test_get_current_user_valid_token(client, test_user, user_token):
    """Test getting current user with valid token."""
    response = client.get(
        "/auth/me",
        headers={"Authorization": f"Bearer {user_token}"},
    )
    assert response.status_code == 200
    data = response.json()
    assert data["username"] == "testuser"


def test_get_current_user_without_token(client):
    """Test getting current user without token returns 401."""
    response = client.get("/auth/me")
    assert response.status_code == 401


def test_register_duplicate_username(client, test_user):
    """Test registering with duplicate username returns error."""
    response = client.post(
        "/auth/register",
        json={
            "username": "testuser",
            "email": "different@example.com",
            "password": "password123",
        },
    )
    assert response.status_code == 400
    assert "already registered" in response.json()["detail"]
