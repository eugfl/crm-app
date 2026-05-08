import uuid
from datetime import datetime

from fastapi import HTTPException
from sqlalchemy.orm import Session, joinedload

from app.models.client import Client
from app.schemas.client import ClientCreate, ClientUpdate

"""
Serviços de banco de dados para Clientes.
Agrupa toda a lógica de acesso a dados (CRUD) da entidade Cliente.
"""


def get_all(db: Session) -> list[Client]:
    return db.query(Client).order_by(Client.full_name).all()


def get_by_id(db: Session, client_id: uuid.UUID) -> Client:
    client = (
        db.query(Client)
        .options(joinedload(Client.contacts))
        .filter(Client.id == client_id)
        .first()
    )
    if not client:
        raise HTTPException(status_code=404, detail="Cliente não encontrado")
    return client


def create(db: Session, data: ClientCreate) -> Client:
    client = Client(**data.model_dump())
    db.add(client)
    db.commit()
    db.refresh(client)
    return client


def update(db: Session, client_id: uuid.UUID, data: ClientUpdate) -> Client:
    client = get_by_id(db, client_id)
    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(client, field, value)
    db.commit()
    db.refresh(client)
    return client


def delete(db: Session, client_id: uuid.UUID) -> None:
    client = get_by_id(db, client_id)
    db.delete(client)
    db.commit()


def get_report(db: Session) -> list[Client]:
    return (
        db.query(Client)
        .options(joinedload(Client.contacts))
        .order_by(Client.full_name)
        .all()
    )
