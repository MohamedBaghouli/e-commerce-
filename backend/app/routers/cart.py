from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException

from app.core.dependencies import get_current_user
from app.models.cart import Cart, CartItem
from app.models.product import Product
from app.models.user import User
from app.schemas.cart import CartItemIn, CartItemUpdate

router = APIRouter(prefix="/cart", tags=["Cart"])


async def _get_or_create_cart(user_id: str) -> Cart:
    cart = await Cart.find_one(Cart.user_id == user_id)
    if not cart:
        cart = Cart(user_id=user_id, items=[])
        await cart.insert()
    return cart


@router.get("")
async def get_cart(user: User = Depends(get_current_user)):
    cart = await _get_or_create_cart(str(user.id))
    return {
        "id": str(cart.id),
        "user_id": cart.user_id,
        "items": [item.model_dump() for item in cart.items],
        "updated_at": cart.updated_at.isoformat(),
    }


@router.post("/items", status_code=201)
async def add_item(body: CartItemIn, user: User = Depends(get_current_user)):
    # Validate product exists
    product = await Product.get(body.product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    # Find variant and check stock
    variant = next(
        (v for v in product.variants if v.get("sku") == body.variant_sku), None
    )
    if not variant:
        raise HTTPException(status_code=404, detail="Variant not found")
    if variant.get("stock", 0) < body.qty:
        raise HTTPException(status_code=400, detail="Insufficient stock")

    cart = await _get_or_create_cart(str(user.id))

    # If item already in cart, update qty
    for item in cart.items:
        if item.variant_sku == body.variant_sku:
            item.qty += body.qty
            item.price_snapshot = product.price
            cart.updated_at = datetime.now(timezone.utc)
            await cart.save()
            return {"detail": "Item quantity updated"}

    cart.items.append(
        CartItem(
            product_id=body.product_id,
            variant_sku=body.variant_sku,
            qty=body.qty,
            price_snapshot=product.price,
        )
    )
    cart.updated_at = datetime.now(timezone.utc)
    await cart.save()
    return {"detail": "Item added to cart"}


@router.patch("/items/{variant_sku}")
async def update_item_qty(
    variant_sku: str, body: CartItemUpdate, user: User = Depends(get_current_user)
):
    cart = await _get_or_create_cart(str(user.id))
    for item in cart.items:
        if item.variant_sku == variant_sku:
            item.qty = body.qty
            cart.updated_at = datetime.now(timezone.utc)
            await cart.save()
            return {"detail": "Quantity updated"}
    raise HTTPException(status_code=404, detail="Item not in cart")


@router.delete("/items/{variant_sku}")
async def remove_item(variant_sku: str, user: User = Depends(get_current_user)):
    cart = await _get_or_create_cart(str(user.id))
    original_len = len(cart.items)
    cart.items = [i for i in cart.items if i.variant_sku != variant_sku]
    if len(cart.items) == original_len:
        raise HTTPException(status_code=404, detail="Item not in cart")
    cart.updated_at = datetime.now(timezone.utc)
    await cart.save()
    return {"detail": "Item removed"}
