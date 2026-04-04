from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, Query
from typing import Optional

from app.core.dependencies import require_admin
from app.models.product import Product
from app.models.user import User
from app.schemas.product import ProductCreate, ProductUpdate, ProductOut

router = APIRouter(prefix="/admin/products", tags=["Admin – Products"])


@router.get("", dependencies=[Depends(require_admin)])
async def list_all_products(
    status: Optional[str] = None,
    search: Optional[str] = None,
    page: int = Query(1, ge=1),
    per_page: int = Query(25, ge=1, le=100),
):
    query = {}
    if status:
        query["status"] = status
    if search:
        query["$or"] = [
            {"name": {"$regex": search, "$options": "i"}},
            {"sku": {"$regex": search, "$options": "i"}},
        ]

    find_q = Product.find(query) if query else Product.find_all()
    total = await find_q.count()
    products = await find_q.sort("-updated_at").skip((page - 1) * per_page).limit(per_page).to_list()

    return {
        "total": total,
        "page": page,
        "per_page": per_page,
        "products": [
            {
                "id": str(p.id),
                "name": p.name,
                "sku": p.sku,
                "price": p.price,
                "category_id": p.category_id,
                "status": p.status,
                "variants": p.variants,
                "images": p.images,
                "is_new": p.is_new,
                "updated_at": p.updated_at.isoformat(),
            }
            for p in products
        ],
    }


@router.post("", status_code=201, dependencies=[Depends(require_admin)])
async def create_product(body: ProductCreate):
    existing = await Product.find_one(Product.sku == body.sku)
    if existing:
        raise HTTPException(status_code=409, detail="SKU already exists")

    product = Product(
        **body.model_dump(),
        variants=[v.model_dump() for v in body.variants] if body.variants else [],
    )
    await product.insert()
    return {"id": str(product.id), "detail": "Product created"}


@router.put("/{product_id}", dependencies=[Depends(require_admin)])
async def update_product(product_id: str, body: ProductUpdate):
    product = await Product.get(product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    update_data = body.model_dump(exclude_unset=True)
    if "variants" in update_data and update_data["variants"] is not None:
        update_data["variants"] = [
            v.model_dump() if hasattr(v, "model_dump") else v
            for v in update_data["variants"]
        ]

    for field, value in update_data.items():
        setattr(product, field, value)
    product.updated_at = datetime.now(timezone.utc)
    await product.save()
    return {"detail": "Product updated"}


@router.delete("/{product_id}", dependencies=[Depends(require_admin)])
async def delete_product(product_id: str):
    product = await Product.get(product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    product.status = "archived"
    product.updated_at = datetime.now(timezone.utc)
    await product.save()
    return {"detail": "Product archived"}
