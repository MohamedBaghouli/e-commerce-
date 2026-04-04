from datetime import datetime
from typing import Optional

from beanie import Document
from beanie import Indexed
from pydantic import EmailStr, Field


class User(Document):
    email: Indexed(EmailStr, unique=True)
    password_hash: str
    role: str = Field(default="client", pattern=r"^(admin|client)$")
    first_name: str = ""
    last_name: str = ""
    avatar: str = ""
    is_active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    last_login: Optional[datetime] = None

    class Settings:
        name = "users"
