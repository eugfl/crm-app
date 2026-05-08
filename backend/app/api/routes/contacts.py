import uuid

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.deps import get_current_user
from app.db.session import get_db
from app.models.user import User
from app.schemas.contact import ContactCreate, ContactUpdate, ContactResponse
from app.services import contact as contact_service

"""
Rotas para o CRUD de Contatos de um Cliente específico.
Note o prefixo contendo o {client_id}.
"""

router = APIRouter(
    prefix="/clients/{client_id}/contacts",
    tags=["Contacts"],
)


@router.get("", response_model=list[ContactResponse])
def list_contacts(
    client_id: uuid.UUID,
    db: Session = Depends(get_db),
    _: User = Depends(get_current_user),
):
    return contact_service.get_all_by_client(db, client_id)


@router.get("/{contact_id}", response_model=ContactResponse)
def get_contact(
    client_id: uuid.UUID,
    contact_id: uuid.UUID,
    db: Session = Depends(get_db),
    _: User = Depends(get_current_user),
):
    return contact_service.get_by_id(db, client_id, contact_id)


@router.post("", response_model=ContactResponse, status_code=201)
def create_contact(
    client_id: uuid.UUID,
    body: ContactCreate,
    db: Session = Depends(get_db),
    _: User = Depends(get_current_user),
):
    return contact_service.create(db, client_id, body)


@router.put("/{contact_id}", response_model=ContactResponse)
def update_contact(
    client_id: uuid.UUID,
    contact_id: uuid.UUID,
    body: ContactUpdate,
    db: Session = Depends(get_db),
    _: User = Depends(get_current_user),
):
    return contact_service.update(db, client_id, contact_id, body)


@router.delete("/{contact_id}", status_code=204)
def delete_contact(
    client_id: uuid.UUID,
    contact_id: uuid.UUID,
    db: Session = Depends(get_db),
    _: User = Depends(get_current_user),
):
    contact_service.delete(db, client_id, contact_id)
