from datetime import datetime
from typing import Optional

from beanie import Document
from pydantic import Field


class ActivityLog(Document):
    event_type: str
    description: str = ""
    related_id: Optional[str] = None
    severity: str = Field(default="info", pattern=r"^(info|warning|critical)$")
    admin_id: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "activity_logs"
        indexes = ["created_at", "event_type"]
