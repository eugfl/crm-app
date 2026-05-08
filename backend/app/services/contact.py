import uuid

from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.models.contact import Contact
from app.models.client import Client
from app.schemas.contact import ContactCreate, ContactUpdate

"""
Serviços de banco de dados para Contatos.
Garante que todo contato sempre pertença a um cliente válido.
"""


def _assert_client_exists(db: Session, client_id: uuid.UUID) -> None:
    if not db.query(Client).filter(Client.id == client_id).first():
        raise HTTPException(status_code=404, detail="Cliente não encontrado")


def get_all_by_client(db: Session, client_id: uuid.UUID) -> list[Contact]:
    _assert_client_exists(db, client_id)
    return (
        db.query(Contact)
        .filter(Contact.client_id == client_id)
        .order_by(Contact.full_name)
        .all()
    )


def get_by_id(db: Session, client_id: uuid.UUID, contact_id: uuid.UUID) -> Contact:
    contact = (
        db.query(Contact)
        .filter(Contact.id == contact_id, Contact.client_id == client_id)
        .first()
    )
    if not contact:
        raise HTTPException(status_code=404, detail="Contato não encontrado")
    return contact


def create(db: Session, client_id: uuid.UUID, data: ContactCreate) -> Contact:
    _assert_client_exists(db, client_id)
    contact = Contact(client_id=client_id, **data.model_dump())
    db.add(contact)
    db.commit()
    db.refresh(contact)
    return contact


def update(
    db: Session,
    client_id: uuid.UUID,
    contact_id: uuid.UUID,
    data: ContactUpdate,
) -> Contact:
    contact = get_by_id(db, client_id, contact_id)
    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(contact, field, value)
    db.commit()
    db.refresh(contact)
    return contact


def delete(db: Session, client_id: uuid.UUID, contact_id: uuid.UUID) -> None:
    contact = get_by_id(db, client_id, contact_id)
    db.delete(contact)
    db.commit()
