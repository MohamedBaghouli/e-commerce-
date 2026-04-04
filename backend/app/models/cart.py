from datetime import datetime
from typing import List

from beanie import Document, Indexed
from pydantic import BaseModel, Field


class CartItem(BaseModel):
    product_id: str
    variant_sku: str
    qty: int = Field(ge=1)
    price_snapshot: float = Field(gt=0)


class Cart(Document):
    user_id: Indexed(str, unique=True)
    items: List[CartItem] = []
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "carts"
