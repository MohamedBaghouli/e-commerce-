from fastapi import APIRouter

from app.models.category import Category

router = APIRouter(prefix="/categories", tags=["Categories"])


@router.get("")
async def list_categories():
    categories = await Category.find_all().sort("+display_order").to_list()
    return [
        {
            "id": str(c.id),
            "name": c.name,
            "slug": c.slug,
            "parent_id": c.parent_id,
            "display_order": c.display_order,
            "image": c.image,
        }
        for c in categories
    ]
