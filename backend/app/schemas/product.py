from typing import List, Optional

from pydantic import BaseModel, Field


class VariantIn(BaseModel):
    color: str
    size: str
    stock: int = Field(ge=0)
    sku: str = Field(pattern=r"^[A-Za-z0-9\-]+$")


class ProductCreate(BaseModel):
    name: str = Field(min_length=1, max_length=200)
    description: str = ""
    sku: str = Field(pattern=r"^[A-Za-z0-9\-]+$")
    price: float = Field(gt=0)
    category_id: str = ""
    collection_name: str = ""
    images: List[str] = []
    variants: List[VariantIn] = []
    status: str = Field(default="active", pattern=r"^(active|low_stock|archived)$")
    is_new: bool = False
    material: str = ""


class ProductUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=1, max_length=200)
    description: Optional[str] = None
    price: Optional[float] = Field(None, gt=0)
    category_id: Optional[str] = None
    collection_name: Optional[str] = None
    images: Optional[List[str]] = None
    variants: Optional[List[VariantIn]] = None
    status: Optional[str] = Field(None, pattern=r"^(active|low_stock|archived)$")
    is_new: Optional[bool] = None
    material: Optional[str] = None


class ProductOut(BaseModel):
    id: str
    name: str
    description: str
    sku: str
    price: float
    category_id: str
    collection_name: str
    images: List[str]
    variants: list
    status: str
    is_new: bool
    material: str

    model_config = {"from_attributes": True}
