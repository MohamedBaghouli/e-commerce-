from typing import Optional

from beanie import Document, Indexed
from pydantic import Field


class Category(Document):
    name: str
    slug: Indexed(str, unique=True)
    parent_id: Optional[str] = None
    display_order: int = 0
    image: str = ""

    class Settings:
        name = "categories"
