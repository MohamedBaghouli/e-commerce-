from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException

from app.core.dependencies import get_current_user
from app.models.cart import Cart
from app.models.order import Order, OrderItem, ShippingAddress, PaymentInfo, StatusEntry
from app.models.user import User
from app.schemas.order import OrderCreate, OrderOut

router = APIRouter(prefix="/orders", tags=["Orders"])

TAX_RATE = 0.08
PRIORITY_SHIPPING_COST = 25.00


async def _next_order_number() -> int:
    """Auto-increment order number via a counters collection."""
    from app.database import _client
    from app.config import get_settings

    db = _client[get_settings().MONGO_DB_NAME]
    result = await db.counters.find_one_and_update(
        {"_id": "order_number"},
        {"$inc": {"seq": 1}},
        return_document=True,
    )
    if result is None:
        await db.counters.insert_one({"_id": "order_number", "seq": 1001})
        return 1001
    return result["seq"]


@router.post("", response_model=OrderOut, status_code=201)
async def create_order(body: OrderCreate, user: User = Depends(get_current_user)):
    cart = await Cart.find_one(Cart.user_id == str(user.id))
    if not cart or not cart.items:
        raise HTTPException(status_code=400, detail="Cart is empty")

    # Build order items from cart
    order_items = []
    subtotal = 0.0
    for ci in cart.items:
        item_total = ci.price_snapshot * ci.qty
        subtotal += item_total
        order_items.append(
            OrderItem(
                product_id=ci.product_id,
                variant_sku=ci.variant_sku,
                name=ci.variant_sku,  # Will be enriched by frontend display
                qty=ci.qty,
                unit_price=ci.price_snapshot,
                item_total=item_total,
            )
        )

    shipping_cost = PRIORITY_SHIPPING_COST if body.shipping_method == "priority" else 0.0
    tax = round(subtotal * TAX_RATE, 2)
    total = round(subtotal + shipping_cost + tax, 2)

    order_number = await _next_order_number()

    order = Order(
        order_number=order_number,
        user_id=str(user.id),
        items=order_items,
        shipping_address=ShippingAddress(**body.shipping_address.model_dump()),
        shipping_method=body.shipping_method,
        shipping_cost=shipping_cost,
        subtotal=subtotal,
        tax=tax,
        total=total,
        payment_info=PaymentInfo(
            method=body.payment.method,
            card_last4=body.payment.card_last4,
            status="completed",
            transaction_id=f"txn_{order_number}",
        ),
        status="pending",
        status_history=[
            StatusEntry(status="pending", note="Order placed")
        ],
    )
    await order.insert()

    # Clear the cart
    cart.items = []
    cart.updated_at = datetime.now(timezone.utc)
    await cart.save()

    return _order_to_out(order)


@router.get("", response_model=list[OrderOut])
async def list_my_orders(user: User = Depends(get_current_user)):
    orders = (
        await Order.find(Order.user_id == str(user.id))
        .sort("-created_at")
        .to_list()
    )
    return [_order_to_out(o) for o in orders]


@router.get("/{order_id}", response_model=OrderOut)
async def get_order(order_id: str, user: User = Depends(get_current_user)):
    order = await Order.get(order_id)
    if not order or order.user_id != str(user.id):
        raise HTTPException(status_code=404, detail="Order not found")
    return _order_to_out(order)


def _order_to_out(order: Order) -> OrderOut:
    return OrderOut(
        id=str(order.id),
        order_number=order.order_number,
        user_id=order.user_id,
        items=[item.model_dump() for item in order.items],
        shipping_address=order.shipping_address.model_dump(),
        shipping_method=order.shipping_method,
        shipping_cost=order.shipping_cost,
        subtotal=order.subtotal,
        tax=order.tax,
        total=order.total,
        payment_info=order.payment_info.model_dump(),
        status=order.status,
        status_history=[s.model_dump() for s in order.status_history],
        created_at=order.created_at.isoformat(),
    )
