from typing import Optional

from fastapi import APIRouter, HTTPException, Query

from app.models.product import Product
from app.schemas.product import ProductOut

router = APIRouter(prefix="/products", tags=["Products"])


@router.get("", response_model=list[ProductOut])
async def list_products(
    category: Optional[str] = None,
    color: Optional[str] = None,
    size: Optional[str] = None,
    min_price: Optional[float] = Query(None, ge=0),
    max_price: Optional[float] = Query(None, ge=0),
    search: Optional[str] = None,
    sort: Optional[str] = Query("newest", pattern=r"^(newest|price_asc|price_desc|popular)$"),
    page: int = Query(1, ge=1),
    per_page: int = Query(24, ge=1, le=100),
):
    query = {}

    if category:
        query["category_id"] = category
    if min_price is not None or max_price is not None:
        price_q = {}
        if min_price is not None:
            price_q["$gte"] = min_price
        if max_price is not None:
            price_q["$lte"] = max_price
        query["price"] = price_q
    if color:
        query["variants.color"] = {"$regex": color, "$options": "i"}
    if size:
        query["variants.size"] = size

    # Only show active / low_stock to public
    query["status"] = {"$in": ["active", "low_stock"]}

    find_q = Product.find(query)

    # Sorting
    if sort == "price_asc":
        find_q = find_q.sort("+price")
    elif sort == "price_desc":
        find_q = find_q.sort("-price")
    else:
        find_q = find_q.sort("-created_at")

    # Text search
    if search:
        find_q = Product.find(
            {"$text": {"$search": search}, **query}
        ).sort("-created_at")

    total = await find_q.count()
    products = await find_q.skip((page - 1) * per_page).limit(per_page).to_list()

    return [
        ProductOut(
            id=str(p.id),
            name=p.name,
            description=p.description,
            sku=p.sku,
            price=p.price,
            category_id=p.category_id,
            collection_name=p.collection_name,
            images=p.images,
            variants=p.variants,
            status=p.status,
            is_new=p.is_new,
            material=p.material,
        )
        for p in products
    ]


@router.get("/{product_id}", response_model=ProductOut)
async def get_product(product_id: str):
    product = await Product.get(product_id)
    if not product or product.status == "archived":
        raise HTTPException(status_code=404, detail="Product not found")
    return ProductOut(
        id=str(product.id),
        name=product.name,
        description=product.description,
        sku=product.sku,
        price=product.price,
        category_id=product.category_id,
        collection_name=product.collection_name,
        images=product.images,
        variants=product.variants,
        status=product.status,
        is_new=product.is_new,
        material=product.material,
    )
