import uuid
from datetime import datetime

from pydantic import BaseModel, EmailStr
from app.schemas.contact import ContactResponse


class ClientCreate(BaseModel):
    full_name: str
    emails: list[EmailStr]
    phones: list[str]
    registered_at: datetime


class ClientUpdate(BaseModel):
    full_name: str | None = None
    emails: list[EmailStr] | None = None
    phones: list[str] | None = None
    registered_at: datetime | None = None


class ClientResponse(BaseModel):
    id: uuid.UUID
    full_name: str
    emails: list[str]
    phones: list[str]
    registered_at: datetime
    created_at: datetime

    model_config = {"from_attributes": True}


class ClientWithContacts(ClientResponse):
    contacts: list[ContactResponse] = []
