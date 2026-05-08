import uuid
from datetime import datetime

from pydantic import BaseModel, EmailStr


class ContactCreate(BaseModel):
    full_name: str
    emails: list[EmailStr]
    phones: list[str]


class ContactUpdate(BaseModel):
    full_name: str | None = None
    emails: list[EmailStr] | None = None
    phones: list[str] | None = None


class ContactResponse(BaseModel):
    id: uuid.UUID
    client_id: uuid.UUID
    full_name: str
    emails: list[str]
    phones: list[str]
    created_at: datetime

    model_config = {"from_attributes": True}
