from typing import List

from pydantic import BaseModel, Field


class CartItemIn(BaseModel):
    product_id: str
    variant_sku: str = Field(pattern=r"^[A-Za-z0-9\-]+$")
    qty: int = Field(ge=1, le=99)


class CartItemUpdate(BaseModel):
    qty: int = Field(ge=1, le=99)


class CartOut(BaseModel):
    id: str
    user_id: str
    items: list
    updated_at: str

    model_config = {"from_attributes": True}
