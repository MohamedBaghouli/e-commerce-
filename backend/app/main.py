from fastapi import FastAPI
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded

from app.config import get_settings
from app.database import connect_db, close_db
from app.middleware.cors import add_cors
from app.middleware.rate_limit import limiter

from app.routers.auth import router as auth_router
from app.routers.users import router as users_router
from app.routers.products import router as products_router
from app.routers.categories import router as categories_router
from app.routers.cart import router as cart_router
from app.routers.orders import router as orders_router
from app.routers.admin.dashboard import router as admin_dashboard_router
from app.routers.admin.products import router as admin_products_router
from app.routers.admin.users import router as admin_users_router


def create_app() -> FastAPI:
    settings = get_settings()

    app = FastAPI(
        title="ATELIER E-Commerce API",
        version="1.0.0",
        description="Luxury fashion e-commerce backend",
        docs_url="/docs" if settings.DEBUG else None,
        redoc_url="/redoc" if settings.DEBUG else None,
    )

    # Rate limiter
    app.state.limiter = limiter
    app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

    # CORS
    add_cors(app)

    # Lifecycle
    @app.on_event("startup")
    async def startup():
        await connect_db()

    @app.on_event("shutdown")
    async def shutdown():
        await close_db()

    # Public routes
    app.include_router(auth_router)
    app.include_router(products_router)
    app.include_router(categories_router)

    # Authenticated routes
    app.include_router(users_router)
    app.include_router(cart_router)
    app.include_router(orders_router)

    # Admin routes
    app.include_router(admin_dashboard_router)
    app.include_router(admin_products_router)
    app.include_router(admin_users_router)

    @app.get("/health")
    async def health():
        return {"status": "ok"}

    return app


app = create_app()
