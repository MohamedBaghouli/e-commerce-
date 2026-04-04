from typing import List, Optional

from pydantic import BaseModel, Field


class OrderShippingAddress(BaseModel):
    full_name: str = Field(min_length=1, max_length=200)
    street: str = Field(min_length=1, max_length=300)
    city: str = Field(min_length=1, max_length=100)
    postal_code: str = Field(min_length=1, max_length=20)
    country: str = Field(default="US", max_length=2)


class OrderPaymentIn(BaseModel):
    method: str = Field(pattern=r"^(credit_card|digital_pay)$")
    card_last4: str = Field(max_length=4, pattern=r"^\d{0,4}$", default="")


class OrderCreate(BaseModel):
    shipping_address: OrderShippingAddress
    shipping_method: str = Field(default="standard", pattern=r"^(standard|priority)$")
    payment: OrderPaymentIn


class OrderStatusUpdate(BaseModel):
    status: str = Field(
        pattern=r"^(pending|processing|shipped|delivered|cancelled)$"
    )
    note: str = ""


class OrderOut(BaseModel):
    id: str
    order_number: int
    user_id: str
    items: list
    shipping_address: dict
    shipping_method: str
    shipping_cost: float
    subtotal: float
    tax: float
    total: float
    payment_info: dict
    status: str
    status_history: list
    created_at: str

    model_config = {"from_attributes": True}
