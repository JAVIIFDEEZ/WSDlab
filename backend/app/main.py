import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from .database import engine, Base, SessionLocal
from .models import user as user_model
from .routers import auth, users
from .auth.jwt import get_password_hash

# Create database tables
Base.metadata.create_all(bind=engine)


def _create_default_admin():
    """Create default admin user if no admin exists."""
    db = SessionLocal()
    try:
        from .models.user import User
        admin = db.query(User).filter(User.role == "admin").first()
        if not admin:
            admin_password = os.getenv("ADMIN_PASSWORD", "admin123")
            admin_user = User(
                username="admin",
                email="admin@timebank.com",
                hashed_password=get_password_hash(admin_password),
                full_name="System Administrator",
                role="admin",
                is_active=True,
            )
            db.add(admin_user)
            db.commit()
    finally:
        db.close()


@asynccontextmanager
async def lifespan(app: FastAPI):
    _create_default_admin()
    yield


app = FastAPI(
    title="Time Bank API",
    description="A peer-to-peer platform for exchanging services using time credits",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS middleware – restrict origins via environment variable in production
_raw_origins = os.getenv("ALLOWED_ORIGINS", "*")
allowed_origins = [o.strip() for o in _raw_origins.split(",")] if _raw_origins != "*" else ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(users.router)


@app.get("/health")
def health_check():
    """Health check endpoint."""
    return {"status": "healthy", "service": "Time Bank API"}
