from datetime import datetime
from typing import List, Optional

from beanie import Document, Indexed
from pydantic import BaseModel, Field


class OrderItem(BaseModel):
    product_id: str
    variant_sku: str
    name: str
    qty: int = Field(ge=1)
    unit_price: float
    item_total: float


class ShippingAddress(BaseModel):
    full_name: str
    street: str
    city: str
    postal_code: str
    country: str = "US"


class PaymentInfo(BaseModel):
    method: str = Field(pattern=r"^(credit_card|digital_pay)$")
    card_last4: str = Field(max_length=4, default="")
    transaction_id: str = ""
    status: str = Field(default="pending", pattern=r"^(completed|pending|failed)$")


class StatusEntry(BaseModel):
    status: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    note: str = ""


class Order(Document):
    order_number: Indexed(int, unique=True)
    user_id: str
    items: List[OrderItem]
    shipping_address: ShippingAddress
    shipping_method: str = Field(default="standard", pattern=r"^(standard|priority)$")
    shipping_cost: float = 0.0
    subtotal: float
    tax: float
    total: float
    payment_info: PaymentInfo
    status: str = Field(
        default="pending",
        pattern=r"^(pending|processing|shipped|delivered|cancelled)$",
    )
    status_history: List[StatusEntry] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "orders"
        indexes = ["user_id", "status"]
