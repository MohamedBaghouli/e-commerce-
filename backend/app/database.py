from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie

from app.config import get_settings
from app.models.user import User
from app.models.product import Product
from app.models.category import Category
from app.models.cart import Cart
from app.models.order import Order
from app.models.activity_log import ActivityLog

_client: AsyncIOMotorClient | None = None


async def connect_db():
    global _client
    settings = get_settings()
    _client = AsyncIOMotorClient(settings.MONGO_URI)
    await init_beanie(
        database=_client[settings.MONGO_DB_NAME],
        document_models=[User, Product, Category, Cart, Order, ActivityLog],
    )


async def close_db():
    global _client
    if _client:
        _client.close()
