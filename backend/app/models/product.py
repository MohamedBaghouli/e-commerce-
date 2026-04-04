from datetime import datetime
from typing import List, Optional

from beanie import Document, Indexed
from pydantic import BaseModel, Field


class ProductVariant(BaseModel):
    """Embedded sub-document"""
    color: str = ""
    size: str = ""
    stock: int = 0
    sku: str = ""


class Product(Document):
    name: str
    description: str = ""
    sku: Indexed(str, unique=True)
    price: float = Field(gt=0)
    category_id: str = ""
    collection_name: str = ""
    images: List[str] = []
    variants: List[dict] = []  # [{color, size, stock, sku}]
    status: str = Field(default="active", pattern=r"^(active|low_stock|archived)$")
    is_new: bool = False
    material: str = ""
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "products"
        indexes = ["category_id", "status"]
